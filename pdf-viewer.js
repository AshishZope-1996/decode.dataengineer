import { getDocument, GlobalWorkerOptions } from "./vendor/pdfjs/pdf.min.mjs";

GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.min.mjs", import.meta.url).href;

const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));
const isCancelled = (error) => error?.name === "RenderingCancelledException" || error?.name === "AbortException";

export function createPdfViewer({ root, src, initialPage = 1, onPageChange, onZoomChange }) {
  const loading = root.querySelector("[data-pdf-loading]");
  const loadingLabel = root.querySelector("[data-pdf-loading-label]");
  const errorPanel = root.querySelector("[data-pdf-error]");
  const errorMessage = root.querySelector("[data-pdf-error-message]");
  const pagesElement = root.querySelector("[data-pdf-pages]");
  const pageElements = new Map();
  const renderedPages = new Set();
  const renderingTasks = new Map();
  const queuedPages = new Set();
  const renderQueue = [];
  const visiblePages = new Map();
  let loadingTask;
  let pdfDocument;
  let renderObserver;
  let pageObserver;
  let resizeObserver;
  let resizeTimer;
  let currentPage = 1;
  let firstRenderedPage = 1;
  let zoom = 1;
  let rendering = false;
  let destroyed = false;
  let observedWidth = 0;

  function showError(error) {
    if (destroyed) return;
    loading.hidden = true;
    pagesElement.hidden = true;
    errorPanel.hidden = false;
    renderObserver?.disconnect();
    pageObserver?.disconnect();
    renderQueue.length = 0;
    queuedPages.clear();
    errorMessage.textContent = error?.name === "PasswordException"
      ? "This PDF is password-protected and can't be displayed here."
      : "The in-app reader couldn't load this document. Please try again or download the file.";
  }

  function notifyPageChange() {
    onPageChange?.(currentPage, pdfDocument.numPages);
  }

  function updateCurrentPage() {
    let bestPage = currentPage;
    let bestRatio = 0;
    for (const [pageNumber, ratio] of visiblePages) {
      if (ratio > bestRatio) {
        bestPage = pageNumber;
        bestRatio = ratio;
      }
    }
    if (bestRatio > 0 && bestPage !== currentPage) {
      currentPage = bestPage;
      notifyPageChange();
    }
  }

  function createPagePlaceholders(pageCount, aspectRatio) {
    const fragment = document.createDocumentFragment();
    for (let pageNumber = 1; pageNumber <= pageCount; pageNumber++) {
      const page = document.createElement("section");
      page.className = "pdf-page-shell";
      page.dataset.pageNumber = String(pageNumber);
      page.setAttribute("aria-label", `Page ${pageNumber} of ${pageCount}`);
      page.style.aspectRatio = aspectRatio;
      pageElements.set(pageNumber, page);
      fragment.append(page);
      renderObserver?.observe(page);
      pageObserver?.observe(page);
    }
    pagesElement.replaceChildren(fragment);
  }

  function discardCanvas(pageNumber) {
    const page = pageElements.get(pageNumber);
    if (!page || !renderedPages.has(pageNumber)) return;
    page.replaceChildren();
    page.style.width = "100%";
    page.style.height = "";
    renderedPages.delete(pageNumber);
  }

  async function renderPage(pageNumber) {
    if (destroyed || !pdfDocument || renderedPages.has(pageNumber) || renderingTasks.has(pageNumber)) return;
    const pageElement = pageElements.get(pageNumber);
    if (!pageElement) return;

    const page = await pdfDocument.getPage(pageNumber);
    if (destroyed) return;

    const baseViewport = page.getViewport({ scale: 1 });
    const availableWidth = Math.max(1, pagesElement.clientWidth);
    const scale = availableWidth / baseViewport.width * zoom;
    const viewport = page.getViewport({ scale });
    const deviceScale = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.75 : 2);
    const outputScale = Math.min(deviceScale, 8192 / viewport.width, 8192 / viewport.height);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Canvas rendering is not available in this browser.");

    canvas.className = "pdf-page-canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `Page ${pageNumber} of ${pdfDocument.numPages}`);
    canvas.width = Math.ceil(viewport.width * outputScale);
    canvas.height = Math.ceil(viewport.height * outputScale);
    canvas.style.width = `${Math.ceil(viewport.width)}px`;
    canvas.style.height = `${Math.ceil(viewport.height)}px`;
    pageElement.style.width = `${Math.ceil(viewport.width)}px`;
    pageElement.style.height = `${Math.ceil(viewport.height)}px`;
    pageElement.style.aspectRatio = `${viewport.width} / ${viewport.height}`;
    pageElement.replaceChildren(canvas);

    const task = page.render({
      canvas,
      canvasContext: context,
      viewport,
      transform: outputScale === 1 ? null : [outputScale, 0, 0, outputScale, 0, 0]
    });
    renderingTasks.set(pageNumber, task);
    try {
      await task.promise;
      if (!destroyed) {
        renderedPages.add(pageNumber);
        if (pageNumber === firstRenderedPage) loading.hidden = true;
      }
    } finally {
      if (renderingTasks.get(pageNumber) === task) renderingTasks.delete(pageNumber);
    }
  }

  function runRenderQueue() {
    if (rendering || destroyed) return;
    const pageNumber = renderQueue.shift();
    if (!pageNumber) return;
    queuedPages.delete(pageNumber);
    rendering = true;
    renderPage(pageNumber).catch((error) => {
      if (!destroyed && !isCancelled(error)) {
        console.error(`Could not render PDF page ${pageNumber}:`, error);
        if (pageNumber === 1) {
          showError(error);
          return;
        }
        const page = pageElements.get(pageNumber);
        if (page) {
          page.classList.add("pdf-page-error");
          page.setAttribute("aria-label", `Page ${pageNumber} could not be rendered`);
          page.textContent = "This page couldn't be rendered.";
        }
      }
    }).finally(() => {
      rendering = false;
      runRenderQueue();
    });
  }

  function queuePage(pageNumber) {
    if (destroyed || renderedPages.has(pageNumber) || renderingTasks.has(pageNumber) || queuedPages.has(pageNumber)) return;
    queuedPages.add(pageNumber);
    renderQueue.push(pageNumber);
    runRenderQueue();
  }

  function rerenderVisiblePages() {
    if (destroyed || !pdfDocument) return;
    renderQueue.length = 0;
    queuedPages.clear();
    for (const task of renderingTasks.values()) task.cancel();
    renderingTasks.clear();
    for (const [pageNumber, page] of pageElements) {
      const bounds = page.getBoundingClientRect();
      const nearby = bounds.bottom >= -window.innerHeight && bounds.top <= window.innerHeight * 2;
      if (nearby) {
        page.replaceChildren();
        page.style.width = "100%";
        page.style.height = "";
        renderedPages.delete(pageNumber);
        queuePage(pageNumber);
      } else {
        discardCanvas(pageNumber);
      }
    }
  }

  function setZoom(value) {
    const nextZoom = clamp(value, 0.5, 2);
    if (nextZoom === zoom) return;
    zoom = nextZoom;
    onZoomChange?.(zoom);
    rerenderVisiblePages();
  }

  async function loadDocument() {
    loading.hidden = false;
    loadingLabel.textContent = "Preparing your document…";
    errorPanel.hidden = true;
    pagesElement.hidden = true;
    pagesElement.replaceChildren();
    pageElements.clear();
    renderedPages.clear();
    renderQueue.length = 0;
    queuedPages.clear();
    visiblePages.clear();
    currentPage = 1;
    zoom = 1;
    onZoomChange?.(zoom);

    loadingTask = getDocument({
      url: src,
      rangeChunkSize: 65536,
      disableAutoFetch: true
    });
    loadingTask.onProgress = ({ loaded, total }) => {
      if (!destroyed && total > 0) loadingLabel.textContent = `Loading document… ${Math.round(loaded / total * 100)}%`;
    };
    pdfDocument = await loadingTask.promise;
    if (destroyed) return;

    const firstPage = await pdfDocument.getPage(1);
    if (destroyed) return;
    const firstViewport = firstPage.getViewport({ scale: 1 });
    const aspectRatio = `${firstViewport.width} / ${firstViewport.height}`;
    createPagePlaceholders(pdfDocument.numPages, aspectRatio);
    pagesElement.hidden = false;
    currentPage = clamp(Math.trunc(Number(initialPage)) || 1, 1, pdfDocument.numPages);
    firstRenderedPage = currentPage;
    notifyPageChange();
    queuePage(currentPage);
    if (currentPage > 1) {
      requestAnimationFrame(() => {
        if (!destroyed) pageElements.get(currentPage)?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    }
  }

  if ("IntersectionObserver" in window) {
    renderObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const pageNumber = Number(entry.target.dataset.pageNumber);
        if (entry.isIntersecting) queuePage(pageNumber);
        else if (Math.abs(pageNumber - currentPage) > 2) discardCanvas(pageNumber);
      }
    }, { rootMargin: "900px 0px", threshold: 0 });
    pageObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const pageNumber = Number(entry.target.dataset.pageNumber);
        if (entry.isIntersecting) visiblePages.set(pageNumber, entry.intersectionRatio);
        else visiblePages.delete(pageNumber);
      }
      updateCurrentPage();
    }, { threshold: [0.1, 0.25, 0.5, 0.75, 1] });
  }

  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width || 0;
      if (Math.abs(width - observedWidth) < 1) return;
      observedWidth = width;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(rerenderVisiblePages, 120);
    });
    resizeObserver.observe(pagesElement);
  }

  const ready = loadDocument().catch((error) => {
    if (!destroyed) showError(error);
    if (!destroyed) throw error;
  });

  return {
    ready,
    destroy() {
      destroyed = true;
      renderObserver?.disconnect();
      pageObserver?.disconnect();
      resizeObserver?.disconnect();
      clearTimeout(resizeTimer);
      for (const task of renderingTasks.values()) task.cancel();
      renderingTasks.clear();
      loadingTask?.destroy().catch((error) => console.error("Could not stop PDF loading:", error));
    },
    goToPage(pageNumber) {
      const destination = clamp(Math.trunc(pageNumber), 1, pdfDocument?.numPages || 1);
      const page = pageElements.get(destination);
      if (!page) return;
      currentPage = destination;
      notifyPageChange();
      page.scrollIntoView({ behavior: "auto", block: "start" });
      queuePage(destination);
    },
    stepPage(amount) {
      this.goToPage(currentPage + amount);
    },
    zoomBy(amount) {
      setZoom(zoom + amount);
    }
  };
}
