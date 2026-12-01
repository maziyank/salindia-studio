// files.js — Source file drop zone, log helpers
// Loaded as a classic script; files share one global scope (see index.html).
"use strict";

  // -------- file drop ----------
  const drop = $("drop"), fileInput = $("fileInput"), fileList = $("fileList");

  function fmtSize(b) {
    if (b < 1024) return b + " B";
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + " KB";
    return (b / 1024 / 1024).toFixed(1) + " MB";
  }

  function renderFiles() {
    fileList.innerHTML = "";
    state.files.forEach((f, i) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "fname"; name.textContent = f.name; name.title = f.name;
      const size = document.createElement("span");
      size.className = "fsize"; size.textContent = fmtSize(f.size);
      const rm = document.createElement("button");
      rm.type = "button"; rm.textContent = "✕"; rm.title = "Remove";
      rm.onclick = () => { state.files.splice(i, 1); renderFiles(); };
      li.append(name, size, rm);
      fileList.appendChild(li);
    });
  }

  function addFiles(list) {
    for (const f of list) {
      if (!state.files.some((x) => x.name === f.name && x.size === f.size)) {
        state.files.push(f);
      }
    }
    renderFiles();
  }

  drop.addEventListener("click", () => fileInput.click());
  drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } });
  fileInput.addEventListener("change", () => { addFiles(fileInput.files); fileInput.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("drag"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("drag"); }));
  drop.addEventListener("drop", (e) => { if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); });

  // -------- log ----------
  function clearLog() {
    $("log").innerHTML = '<div class="empty">Events will stream here once a job starts.</div>';
  }
  function logLine(kind, text) {
    const log = $("log");
    const empty = log.querySelector(".empty");
    if (empty) empty.remove();
    const ln = document.createElement("div");
    ln.className = "ln " + kind;
    const ts = document.createElement("span");
    ts.className = "ts";
    ts.textContent = new Date().toLocaleTimeString([], { hour12: false });
    const t = document.createElement("span");
    t.className = "txt"; t.textContent = text;
    ln.append(ts, t);
    log.appendChild(ln);
    // cap
    while (log.children.length > 600) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }
