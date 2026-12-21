import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDirectory = path.join(root, "data");
const outputFile = path.join(root, "manifest.json");

const descriptions = {
  sql: "Query, transform, and model data with practical SQL notes and interview guides.",
  python: "Build reliable data workflows with Python fundamentals and coding practice.",
  pyspark: "Process data at scale with Spark concepts, examples, and scenarios.",
  databricks: "Explore lakehouse engineering, notebooks, and the Databricks platform.",
  azure_data_factory: "Design and orchestrate cloud data pipelines with Azure Data Factory.",
  postgresql: "Learn PostgreSQL querying, database design, and performance essentials.",
  aws: "Build cloud-native data platforms with AWS services and patterns.",
  gcp: "Explore Google Cloud data services and modern analytics architectures.",
  git: "Master version control workflows for collaborative engineering.",
  airflow: "Orchestrate dependable data pipelines with Apache Airflow.",
  data_engineering: "Develop the foundations, architecture, and practices of data engineering."
};

const icons = {
  sql: "database",
  python: "code",
  pyspark: "zap",
  databricks: "layers",
  azure_data_factory: "workflow",
  postgresql: "database",
  aws: "cloud",
  gcp: "cloud",
  git: "git-branch",
  airflow: "wind",
  data_engineering: "boxes"
};

function getGitFileDates() {
  if (!existsSync(path.join(root, ".git"))) return new Map();
  const history = execFileSync("git", ["log", "--format=%cI", "--name-only", "--", "data"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"]
  });
  const dates = new Map();
  let commitDate = "";
  for (const line of history.split(/\r?\n/)) {
    if (!line) continue;
    if (/^\d{4}-\d{2}-\d{2}T/.test(line)) {
      commitDate = line;
      continue;
    }
    if (commitDate && line.startsWith("data/")) {
      const file = line.toLowerCase();
      if (!dates.has(file)) dates.set(file, commitDate);
    }
  }
  return dates;
}

function slugify(value) {
  return value.toLowerCase().trim().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function titleFromFilename(filename) {
  return path.basename(filename, path.extname(filename))
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function displayName(folderName) {
  return folderName.replace(/[_-]+/g, " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function keywordsFrom(name, technology) {
  const words = `${technology} ${name}`.replace(/([a-z])([A-Z])/g, "$1 $2").split(/[^a-z0-9]+/i);
  return [...new Set(words.map((word) => word.toLowerCase()).filter((word) => word.length > 1))];
}

async function walk(directory, relativeDirectory = "") {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const documents = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name.startsWith(".")) continue;
    const absolutePath = path.join(directory, entry.name);
    const relativePath = path.join(relativeDirectory, entry.name);
    if (entry.isDirectory()) {
      documents.push(...await walk(absolutePath, relativePath));
      continue;
    }
    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".pdf") continue;
    const file = await stat(absolutePath);
    const title = titleFromFilename(entry.name);
    const normalizedPath = relativePath.split(path.sep).join("/");
    const encodedPath = normalizedPath.split("/").map(encodeURIComponent).join("/");
    documents.push({
      id: `${slugify(normalizedPath)}-${createHash("sha256").update(normalizedPath).digest("hex").slice(0, 8)}`,
      title,
      filename: entry.name,
      path: `data/${encodedPath}`,
      size: file.size,
      updatedAt: gitFileDates.get(`data/${relativePath.replace(/\\/g, "/")}`.toLowerCase()) || file.mtime.toISOString(),
      tags: keywordsFrom(title, relativePath)
    });
  }
  return documents;
}

const gitFileDates = getGitFileDates();
const technologies = [];
const technologyIds = new Set();
try {
  const entries = await readdir(dataDirectory, { withFileTypes: true });
  for (const entry of entries.filter((item) => item.isDirectory() && !item.name.startsWith(".")).sort((a, b) => a.name.localeCompare(b.name))) {
    let key = slugify(entry.name);
    if (technologyIds.has(key)) key = `${key}-${createHash("sha256").update(entry.name).digest("hex").slice(0, 8)}`;
    if (technologyIds.has(key)) throw new Error(`Technology folder could not be assigned a unique route: ${entry.name}`);
    technologyIds.add(key);
    const documents = await walk(path.join(dataDirectory, entry.name), entry.name);
    documents.sort((a, b) => a.title.localeCompare(b.title));
    technologies.push({
      id: key,
      name: displayName(entry.name),
      description: descriptions[key.replace(/-/g, "_")] || `Explore notes, tutorials, and practical resources for ${entry.name.replace(/[_-]+/g, " ")}.`,
      icon: icons[key.replace(/-/g, "_")] || "folder-code",
      documents
    });
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const manifest = { generatedAt: new Date().toISOString(), technologies };
await writeFile(outputFile, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
const documentCount = technologies.reduce((total, technology) => total + technology.documents.length, 0);
console.log(`Generated ${path.relative(root, outputFile)}: ${technologies.length} technologies, ${documentCount} PDF documents.`);
