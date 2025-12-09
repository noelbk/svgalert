const statusPalette = {
  ok: { color: "#1ec177", fill: "#1ec177" },
  warn: { color: "#f5a524", fill: "#f5a524" },
  critical: { color: "#ff4d67", fill: "#ff4d67" },
  offline: { color: "#6f7d99", fill: "#6f7d99" },
};

const defaultStatuses = [
  { name: "edge-fw", status: "warn", label: "Edge FW" },
  { name: "dmz-lb", status: "ok", label: "DMZ LB" },
  { name: "core-switch-a", status: "ok", label: "Core A" },
  { name: "core-switch-b", status: "ok", label: "Core B" },
  { name: "agg-switch-1", status: "offline", label: "Agg 1" },
  { name: "agg-switch-2", status: "ok", label: "Agg 2" },
  { name: "app-cluster", status: "critical", label: "App Cluster" },
  { name: "api-01", status: "warn", label: "API-01" },
  { name: "api-02", status: "ok", label: "API-02" },
  { name: "db-primary", status: "ok", label: "DB Primary" },
  { name: "db-replica", status: "warn", label: "DB Replica" },
  { name: "redis", status: "ok", label: "Redis" },
  { name: "kafka", status: "ok", label: "Kafka" },
  { name: "jump-host", status: "ok", label: "Jump Host" },
  { name: "storage-san", status: "ok", label: "Storage" },
  { name: "monitoring", status: "ok", label: "Monitoring" }
];

const largeSampleStatuses = [
  { name: "edge-east-fw", status: "ok", label: "Edge FW East" },
  { name: "edge-west-fw", status: "warn", label: "Edge FW West" },
  { name: "core-router-1", status: "ok", label: "Core R1" },
  { name: "core-router-2", status: "ok", label: "Core R2" },
  { name: "agg-a", status: "critical", label: "Agg A" },
  { name: "agg-b", status: "ok", label: "Agg B" },
  { name: "leaf-a1", status: "ok", label: "Leaf A1" },
  { name: "leaf-a2", status: "warn", label: "Leaf A2" },
  { name: "leaf-b1", status: "ok", label: "Leaf B1" },
  { name: "leaf-b2", status: "ok", label: "Leaf B2" },
  { name: "compute-a1", status: "ok", label: "Compute A1" },
  { name: "compute-a2", status: "ok", label: "Compute A2" },
  { name: "compute-b1", status: "offline", label: "Compute B1" },
  { name: "compute-b2", status: "ok", label: "Compute B2" },
  { name: "db-east", status: "ok", label: "DB East" },
  { name: "db-west", status: "warn", label: "DB West" },
  { name: "storage-cluster", status: "ok", label: "Storage" },
  { name: "k8s-master", status: "ok", label: "K8s Master" },
  { name: "k8s-worker-1", status: "ok", label: "K8s Worker 1" },
  { name: "k8s-worker-2", status: "ok", label: "K8s Worker 2" }
];

const sampleSvgPath = "sample-diagram.svg";
const largeSamplePath = "sample-diagram-large.svg";
const sampleSvgFallback = `
<svg viewBox="0 0 1100 620" xmlns="http://www.w3.org/2000/svg" aria-label="Datacenter diagram">
  <defs>
    <linearGradient id="wire" x1="0%" x2="100%" y1="0%" y2="0%">
      <stop stop-color="#3a4765" offset="0%"/>
      <stop stop-color="#5f7ab8" offset="100%"/>
    </linearGradient>
    <linearGradient id="rack" x1="0%" x2="0%" y1="0%" y2="100%">
      <stop stop-color="#141c2e" offset="0%"/>
      <stop stop-color="#0d1320" offset="100%"/>
    </linearGradient>
  </defs>
  <rect x="20" y="20" width="1060" height="580" rx="18" fill="#0c111b" stroke="#1f2a3f" stroke-width="2"/>
  <text x="50" y="60" fill="#6f7d99" font-family="SF Mono, monospace" font-size="13">DC-1 / POD A</text>

  <g data-name="edge-fw">
    <rect x="70" y="100" width="150" height="90" rx="12" fill="#16233a" stroke="#2b3b5c"/>
    <path d="M105 155 l25 -35 l25 35 l-25 35 z" fill="none" stroke="#6e8adb"/>
    <text x="145" y="155" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">edge-fw</text>
  </g>
  <g data-name="dmz-lb">
    <rect x="260" y="100" width="160" height="90" rx="12" fill="#16233a" stroke="#2b3b5c"/>
    <circle cx="295" cy="145" r="16" fill="none" stroke="#6e8adb"/>
    <circle cx="335" cy="145" r="16" fill="none" stroke="#6e8adb"/>
    <circle cx="375" cy="145" r="16" fill="none" stroke="#6e8adb"/>
    <text x="340" y="155" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">dmz-lb</text>
  </g>
  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85">
    <path d="M220 145 L260 145"/>
    <path d="M420 145 L470 145"/>
  </g>
  <g stroke="#1f2a3f" stroke-width="2">
    <path d="M220 150 L260 150"/>
    <path d="M420 150 L470 150"/>
  </g>

  <g data-name="core-switch-a">
    <rect x="470" y="80" width="140" height="70" rx="10" fill="#142036" stroke="#2b3b5c"/>
    <text x="540" y="122" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">core-switch-a</text>
  </g>
  <g data-name="core-switch-b">
    <rect x="650" y="80" width="140" height="70" rx="10" fill="#142036" stroke="#2b3b5c"/>
    <text x="720" y="122" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">core-switch-b</text>
  </g>
  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85">
    <path d="M530 150 L530 210"/>
    <path d="M710 150 L710 210"/>
    <path d="M610 115 L650 115"/>
  </g>
  <g stroke="#1f2a3f" stroke-width="2">
    <path d="M610 120 L650 120"/>
  </g>

  <g data-name="agg-switch-1">
    <rect x="470" y="210" width="150" height="70" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="545" y="252" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">agg-switch-1</text>
  </g>
  <g data-name="agg-switch-2">
    <rect x="650" y="210" width="150" height="70" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="725" y="252" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">agg-switch-2</text>
  </g>
  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85">
    <path d="M545 280 L545 330"/>
    <path d="M725 280 L725 330"/>
    <path d="M545 280 C545 300 575 305 610 305 C645 305 675 300 675 280"/>
  </g>
  <g stroke="#1f2a3f" stroke-width="2">
    <path d="M545 285 C545 305 575 310 610 310 C645 310 675 305 675 285"/>
  </g>

  <g data-name="app-cluster">
    <rect x="140" y="310" width="260" height="220" rx="16" fill="url(#rack)" stroke="#263552"/>
    <text x="270" y="338" text-anchor="middle" fill="#8ba8ff" font-family="SF Mono, monospace" font-size="12">app-cluster</text>
    <rect x="170" y="360" width="90" height="60" rx="8" fill="#111827" stroke="#2b3b5c"/>
    <rect x="270" y="360" width="90" height="60" rx="8" fill="#111827" stroke="#2b3b5c"/>
    <rect x="170" y="440" width="90" height="60" rx="8" fill="#111827" stroke="#2b3b5c"/>
    <rect x="270" y="440" width="90" height="60" rx="8" fill="#111827" stroke="#2b3b5c"/>
  </g>
  <g data-name="api-01">
    <rect x="178" y="368" width="74" height="44" rx="6" fill="#16233a" stroke="#2b3b5c"/>
    <text x="215" y="395" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="11">api-01</text>
  </g>
  <g data-name="api-02">
    <rect x="278" y="368" width="74" height="44" rx="6" fill="#16233a" stroke="#2b3b5c"/>
    <text x="315" y="395" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="11">api-02</text>
  </g>
  <g data-name="monitoring">
    <rect x="178" y="448" width="74" height="44" rx="6" fill="#16233a" stroke="#2b3b5c"/>
    <text x="215" y="475" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="11">monitoring</text>
  </g>
  <g data-name="kafka">
    <rect x="278" y="448" width="74" height="44" rx="6" fill="#16233a" stroke="#2b3b5c"/>
    <text x="315" y="475" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="11">kafka</text>
  </g>

  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.75">
    <path d="M545 330 C470 360 380 350 310 370"/>
    <path d="M725 330 C640 360 560 385 400 410"/>
  </g>

  <g data-name="redis">
    <rect x="500" y="390" width="120" height="70" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="560" y="432" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">redis</text>
  </g>
  <g data-name="storage-san">
    <rect x="500" y="490" width="120" height="70" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="560" y="532" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">storage-san</text>
  </g>

  <g data-name="db-primary">
    <rect x="700" y="380" width="150" height="80" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="775" y="430" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">db-primary</text>
  </g>
  <g data-name="db-replica">
    <rect x="900" y="380" width="150" height="80" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="975" y="430" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">db-replica</text>
  </g>

  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.85">
    <path d="M620 425 L700 425"/>
    <path d="M850 425 L900 425"/>
    <path d="M620 515 L775 515"/>
  </g>

  <g data-name="jump-host">
    <rect x="860" y="250" width="150" height="70" rx="10" fill="#16233a" stroke="#2b3b5c"/>
    <text x="935" y="292" text-anchor="middle" fill="#dfe8ff" font-family="SF Mono, monospace" font-size="12">jump-host</text>
  </g>
  <g stroke="url(#wire)" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.75">
    <path d="M725 280 C780 270 830 270 860 285"/>
  </g>
</svg>
`;

const svgHost = document.getElementById("svg-host");
const logEl = document.getElementById("status-log");
const uploadInput = document.getElementById("svg-upload");
const inventoryList = document.getElementById("inventory");
const swatches = Array.from(document.querySelectorAll(".status-swatch"));
const clearAllBtn = document.getElementById("clear-all");
const zoomInBtn = document.getElementById("zoom-in");
const zoomOutBtn = document.getElementById("zoom-out");
const diagramShell = document.getElementById("diagram-shell");

let currentSvg;
let currentEntries = defaultStatuses;
let selectedStatus = null;
let currentZoom = 1;
let currentComponents = [];

const escapeCss = (value) => {
  if (typeof CSS !== "undefined" && CSS.escape) return CSS.escape(value);
  return value.replace(/[^a-zA-Z0-9_-]/g, (c) => `\\${c}`);
};

function setStatusMessage(message, tone = "muted") {
  if (!logEl) return;
  logEl.textContent = message;
  logEl.style.color = tone === "error" ? "#ff7b95" : "var(--muted)";
}

function injectSvg(svgString) {
  const parsed = new DOMParser().parseFromString(svgString, "image/svg+xml");
  const svgEl = parsed.querySelector("svg");
  if (!svgEl) {
    throw new Error("No <svg> element found.");
  }
  svgHost.innerHTML = "";
  svgHost.appendChild(svgEl);
  currentSvg = svgEl;
  currentComponents = collectComponentNames(currentSvg);
  currentZoom = 1;
  updateSvgScale();
  diagramShell?.scrollTo({ left: 0, top: 0, behavior: "auto" });
}

async function loadSvgFromConfig(config) {
  const { path, fallback } = config;
  if (window.location.protocol === "file:" && fallback) {
    injectSvg(fallback);
    return "inline";
  }
  const res = await fetch(path);
  if (res.ok) {
    const text = await res.text();
    injectSvg(text);
    return "fetched";
  }
  if (fallback) {
    injectSvg(fallback);
    return "inline";
  }
  throw new Error(`Fetch failed: ${res.status}`);
}

function resetStatuses() {
  if (!currentSvg) return;
  currentSvg.querySelectorAll(".has-status").forEach((el) => {
    el.classList.remove("has-status", "status-fill");
    el.removeAttribute("data-status-applied");
    el.style.removeProperty("--halo-color");
  });
  const labelLayer = currentSvg.querySelector("#status-label-layer");
  if (labelLayer) {
    labelLayer.remove();
  }
  setStatusMessage("Cleared overlays.");
}

function ensureLabelLayer(svg) {
  let layer = svg.querySelector("#status-label-layer");
  if (!layer) {
    layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    layer.id = "status-label-layer";
    layer.setAttribute("pointer-events", "none");
    svg.appendChild(layer);
  }
  return layer;
}

function updateSvgScale() {
  if (!currentSvg) return;
  const vb = currentSvg.viewBox?.baseVal;
  if (vb && vb.width && vb.height) {
    currentSvg.style.width = `${vb.width * currentZoom}px`;
    currentSvg.style.height = `${vb.height * currentZoom}px`;
  }
}

function applyLabel(target, text) {
  if (!text || typeof target.getBBox !== "function") return;
  const bbox = target.getBBox();
  const labelLayer = ensureLabelLayer(currentSvg);
  const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
  label.setAttribute("x", (bbox.x + bbox.width / 2).toString());
  label.setAttribute("y", (bbox.y - 6).toString());
  label.setAttribute("text-anchor", "middle");
  label.classList.add("status-label");
  label.textContent = text;
  labelLayer.appendChild(label);
}

function renderInventory(entries = currentEntries) {
  if (!inventoryList) return;
  inventoryList.innerHTML = "";
  const names = currentComponents.length
    ? currentComponents
    : entries.map((entry) => entry.name);
  names.forEach((name) => {
    const entry = entries.find((e) => e.name === name);
    const palette = (entry && statusPalette[entry.status]) || { color: "#6e8adb" };
    const item = document.createElement("button");
    item.type = "button";
    item.className = "inventory__item";
    item.dataset.name = name;
    item.innerHTML = `
      <span class="inventory__dot" style="background:${palette.color}"></span>
      <span class="inventory__label">${entry?.label || name}</span>
      <span class="inventory__sub">${name}</span>
    `;
    inventoryList.appendChild(item);
  });
}

function findTargetByName(name) {
  if (!currentSvg) return null;
  return (
    currentSvg.querySelector(`[data-name="${name}"]`) ||
    currentSvg.querySelector(`#${escapeCss(name)}`)
  );
}

function blinkTarget(name) {
  if (!currentSvg) return;
  const target = findTargetByName(name);
  if (!target) {
    setStatusMessage(`Cannot blink; ${name} not in SVG.`, "error");
    return;
  }
  const entry = currentEntries.find((e) => e.name === name);
  const color =
    (entry && statusPalette[entry.status]?.color) ||
    (selectedStatus && statusPalette[selectedStatus]?.color) ||
    "#6e8adb";
  if (entry && entry.status && statusPalette[entry.status]) {
    target.style.setProperty("--halo-color", color);
    target.classList.add("has-status", "status-fill");
  }
  target.style.setProperty("--halo-color", color);
  target.classList.add("is-blinking");
  setTimeout(() => target.classList.remove("is-blinking"), 1200);
}

function blinkByStatus(status) {
  const matches = currentEntries.filter((e) => e.status === status);
  const renderable = matches.filter((e) => Boolean(findTargetByName(e.name)));
  if (renderable.length === 0) {
    setStatusMessage(`No components with status ${status}.`);
    return;
  }
  renderable.forEach((entry) => blinkTarget(entry.name));
  setStatusMessage(`Blinking ${renderable.length} with status ${status}.`);
}

function setZoom(nextZoom) {
  const clamped = Math.min(3, Math.max(0.4, nextZoom));
  currentZoom = clamped;
  updateSvgScale();
  setStatusMessage(`Zoom ${Math.round(currentZoom * 100)}%.`);
}

function handleWheelZoom(event) {
  if (!currentSvg) return;
  event.preventDefault();
  const factor = event.deltaY > 0 ? 0.9 : 1.1;
  setZoom(currentZoom * factor);
}

function applyEntries(entries) {
  resetStatuses();

  const notFound = [];
  let applied = 0;

  currentEntries = entries;
  renderInventory(entries);

  entries.forEach((entry) => {
    const { name, status, label } = entry;
    if (!name || !status) return;

    const palette = statusPalette[status];
    if (!palette) {
      notFound.push(`${name} (bad status)`);
      return;
    }

  const target =
    currentSvg.querySelector(`[data-name="${name}"]`) ||
    currentSvg.querySelector(`#${escapeCss(name)}`);

    if (!target) {
      notFound.push(name);
      return;
    }

    target.style.setProperty("--halo-color", palette.color);
    target.classList.add("has-status", "status-fill");
    target.dataset.statusApplied = status;
    applyLabel(target, label || name);
    applied += 1;
  });

  if (applied === 0 && notFound.length) {
    setStatusMessage(`Nothing applied. Missing: ${notFound.join(", ")}`, "error");
  } else if (notFound.length) {
    setStatusMessage(`Applied ${applied}; missing: ${notFound.join(", ")}`);
  } else {
    setStatusMessage(`Applied ${applied} overlays.`);
  }
}

function scrollToComponent(name) {
  if (!diagramShell || !currentSvg) return;
  const target = findTargetByName(name);
  if (!target || typeof target.getBBox !== "function") return;
  const bbox = target.getBBox();
  const x = bbox.x * currentZoom;
  const y = bbox.y * currentZoom;
  const w = bbox.width * currentZoom;
  const h = bbox.height * currentZoom;
  const left = Math.max(0, x + w / 2 - diagramShell.clientWidth / 2);
  const top = Math.max(0, y + h / 2 - diagramShell.clientHeight / 2);
  diagramShell.scrollTo({ left, top, behavior: "smooth" });
}

function handleUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      injectSvg(String(e.target?.result));
      currentEntries = [];
      applyEntries([]);
      renderInventory([]);
      setStatusMessage(`Loaded ${file.name}.`);
    } catch (err) {
      setStatusMessage("Could not parse that SVG.", "error");
    }
  };
  reader.readAsText(file);
}

function findNamedTarget(node) {
  let cursor = node;
  while (cursor && cursor !== currentSvg) {
    if (cursor.id === "status-label-layer") return null;
    if (cursor.dataset?.name) return { element: cursor, name: cursor.dataset.name };
    if (cursor.id) return { element: cursor, name: cursor.id };
    cursor = cursor.parentNode;
  }
  return null;
}

function collectComponentNames(svg) {
  if (!svg) return [];
  const excludedTags = new Set([
    "defs",
    "lineargradient",
    "radialgradient",
    "clippath",
    "mask",
    "pattern",
    "filter",
    "style",
    "title",
    "desc",
    "metadata"
  ]);
  const nodes = Array.from(svg.querySelectorAll("[data-name], [id]")).filter(
    (node) => !excludedTags.has(node.tagName.toLowerCase())
  );
  const names = nodes
    .map((node) => (node.dataset?.name || node.id || "").trim())
    .filter((n) => n && n !== "status-label-layer");
  return Array.from(new Set(names));
}

function upsertEntry(name, status, label) {
  const next = [...currentEntries];
  const idx = next.findIndex((e) => e.name === name);
  if (!status) {
    if (idx >= 0) next.splice(idx, 1);
  } else if (idx >= 0) {
    next[idx] = { ...next[idx], status, label: next[idx].label || label || name };
  } else {
    next.push({ name, status, label: label || name });
  }
  currentEntries = next;
  applyEntries(next);
}

function toggleStatusForName(name) {
  const existing = currentEntries.find((e) => e.name === name);
  const shouldClear = selectedStatus === "clear" || (existing && existing.status === selectedStatus);
  if (!selectedStatus) {
    setStatusMessage("No status selected; nothing applied.");
    return;
  }
  if (shouldClear) {
    upsertEntry(name, null);
    setStatusMessage(`Cleared status for ${name}.`);
  } else {
    upsertEntry(name, selectedStatus, existing?.label || name);
    setStatusMessage(`Set ${selectedStatus} on ${name}.`);
  }
}

function handleSvgClick(event) {
  if (!currentSvg) return;
  const found = findNamedTarget(event.target);
  if (!found) return;
  if (selectedStatus) toggleStatusForName(found.name);
  blinkTarget(found.name);
}

function setSelectedStatus(status, force = false) {
  if (!(statusPalette[status] || status === "clear")) return;
  const isSame = selectedStatus === status;
  selectedStatus = !force && isSame ? null : status;
  swatches.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.status === selectedStatus);
  });
  if (!selectedStatus) {
    setStatusMessage("Status deselected; clicks will only blink/scroll.");
    return;
  }
  if (selectedStatus !== "clear") {
    blinkByStatus(selectedStatus);
  } else {
    setStatusMessage("Clear mode: click to remove statuses.");
  }
}

async function loadDiagram(kind = "default") {
  const diagrams = {
    large: {
      path: largeSamplePath,
      fallback: sampleSvgFallback,
      statuses: largeSampleStatuses,
      label: "large sample"
    },
    default: {
      path: sampleSvgPath,
      fallback: sampleSvgFallback,
      statuses: defaultStatuses,
      label: "sample diagram"
    }
  };
  const config = diagrams[kind] || diagrams.default;
  try {
    const mode = await loadSvgFromConfig(config);
    currentEntries = config.statuses;
    renderInventory(config.statuses);
    applyEntries(config.statuses);
    setStatusMessage(
      `Loaded ${config.label}${mode === "inline" ? " (inline fallback)" : ""}.`
    );
  } catch (err) {
    renderInventory(config.statuses);
    setStatusMessage(`Could not load ${config.label}. Upload your own SVG to begin.`, "error");
  }
}

async function init() {
  await loadDiagram("default");
  uploadInput.addEventListener("change", handleUpload);
  inventoryList?.addEventListener("click", (event) => {
    const target = event.target.closest(".inventory__item");
    if (!target) return;
    const name = target.dataset.name || "";
    if (selectedStatus) toggleStatusForName(name);
    blinkTarget(name);
    scrollToComponent(name);
  });
  swatches.forEach((btn) =>
    btn.addEventListener("click", () => setSelectedStatus(btn.dataset.status || ""))
  );
  svgHost.addEventListener("click", handleSvgClick);
  clearAllBtn?.addEventListener("click", () => {
    currentEntries = [];
    applyEntries([]);
    setStatusMessage("Cleared all statuses.");
  });
  zoomInBtn?.addEventListener("click", () => setZoom(currentZoom * 1.1));
  zoomOutBtn?.addEventListener("click", () => setZoom(currentZoom * 0.9));
  diagramShell?.addEventListener("wheel", handleWheelZoom, { passive: false });
}

init();
