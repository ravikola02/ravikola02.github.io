(() => {
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(3, "0");
  const chips = (arr) => arr.map((x) => `<span>${x}</span>`).join("");
  let cur = 0, timer = null;

  // dataset-level meta/info.json
  const robots = [...new Set(EPISODES.flatMap((e) => e.robot_type))];
  $("info").textContent = JSON.stringify({
    codebase_version: "career_v2026.12",
    robot_type: "human (robotics engineer)",
    total_episodes: EPISODES.length,
    total_months: EPISODES.reduce((s, e) => s + months(e), 0) + " (episodes overlap)",
    time_span: `${EPISODES.at(-1).from} → ${EPISODES[0].to}`,
    order: "newest first",
    platforms_worked_on: robots,
    channels: CHANNELS,
    splits: { publications: "ICCAR 2024", patents: "1 (India, granted)", open_source: ["h2r_collection", "egoumi", "h2-xr-teleop"] },
  }, null, 2);

  // sidebar
  EPISODES.forEach((e, i) => {
    const b = document.createElement("button");
    b.className = "ep";
    b.innerHTML = `<span class="muted">episode_${pad(i)}</span><b>${e.title}</b><span class="muted small">${e.when} · ${e.approx ? "~" : ""}${months(e)} mo</span>`;
    b.onclick = () => { stop(); show(i); };
    $("episodes").appendChild(b);
  });

  // channel heatmap: rows = channels, columns = episodes (newest left)
  CHANNELS.forEach((c) => {
    const l = document.createElement("div");
    l.textContent = c;
    $("labels").appendChild(l);
  });
  $("grid").style.gridTemplateColumns = `repeat(${EPISODES.length}, 1fr)`;
  CHANNELS.forEach((_, r) => EPISODES.forEach((e, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.style.setProperty("--v", e.ch[r]);
    cell.title = `${CHANNELS[r]} · ${e.title}: ${e.ch[r]}`;
    cell.onclick = () => { stop(); show(i); };
    $("grid").appendChild(cell);
  }));
  $("years").style.gridTemplateColumns = `repeat(${EPISODES.length}, 1fr)`;
  EPISODES.forEach((e) => {
    const y = document.createElement("span");
    y.textContent = e.from.slice(0, 4);
    $("years").appendChild(y);
  });

  function show(i) {
    cur = (i + EPISODES.length) % EPISODES.length;
    const e = EPISODES[cur];
    $("ep-id").textContent = `episode_${pad(cur)}`;
    $("ep-when").textContent = e.when;
    $("ep-len").textContent = `length: ${e.approx ? "~" : ""}${months(e)} months`;
    $("ep-title").textContent = e.title;
    $("ep-where").textContent = e.where;
    $("ep-task").textContent = e.task;
    $("ep-summary").textContent = e.summary;
    const list = (id, arr) => { $(id).innerHTML = arr.map((x) => `<li>${x}</li>`).join(""); };
    list("ep-actions", e.actions);
    list("ep-obs", e.obs);
    $("ep-links").innerHTML = e.links.map((l) => `<a href="${l.u}">${l.t} ↗</a>`).join("");
    $("ep-robot").innerHTML = chips(e.robot_type);
    $("ep-stack").innerHTML = chips(e.stack);
    $("ep-tags").innerHTML = chips(e.tags);
    $("ep-features").innerHTML =
      e.features.obs.map((k) => `<tr><td class="mono">${k.startsWith("observation") ? k : "observation · " + k}</td><td class="muted">input</td></tr>`).join("") +
      e.features.action.map((k) => `<tr><td class="mono acc">action · ${k}</td><td class="muted">output</td></tr>`).join("");

    const m = $("ep-media");
    if (e.media.length) {
      m.className = "frames";
      m.innerHTML = e.media.map((f) => `<figure>${f.vid
        ? `<video src="${f.vid}" autoplay muted loop playsinline></video>`
        : `<img src="${f.img}" alt="${f.cap}" loading="lazy">`}<figcaption>${f.cap}</figcaption></figure>`).join("");
    } else if (e.diagram) {
      m.className = "frames diagram";
      m.innerHTML = e.diagram.map((s) => s === "→"
        ? `<span class="arrow">→</span>` : `<span class="node">${s}</span>`).join("");
    } else {
      m.className = "frames empty";
      m.innerHTML = `<span class="muted">no video frames for this episode — see actions below</span>`;
    }

    document.querySelectorAll(".ep").forEach((b, j) => b.classList.toggle("on", j === cur));
    $("cursor").style.left = `${(cur / EPISODES.length) * 100}%`;
    $("cursor").style.width = `${100 / EPISODES.length}%`;
    history.replaceState(null, "", `#ep${cur}`);
  }

  function stop() { clearInterval(timer); timer = null; $("play").textContent = "▶"; }
  function play() {
    if (timer) return stop();
    $("play").textContent = "⏸";
    timer = setInterval(() => show(cur + 1), 7000);
  }

  $("prev").onclick = () => { stop(); show(cur - 1); };
  $("next").onclick = () => { stop(); show(cur + 1); };
  $("play").onclick = play;
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight") { stop(); show(cur + 1); }
    else if (ev.key === "ArrowLeft") { stop(); show(cur - 1); }
    else if (ev.key === " " && ev.target === document.body) { ev.preventDefault(); play(); }
  });

  const h = location.hash.match(/^#ep(\d+)$/);
  show(h ? +h[1] : 0);
})();
