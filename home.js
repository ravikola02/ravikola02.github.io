(() => {
  const poster = (src) => src.replace(/\.mp4$/, ".poster.jpg");
  const vid = (src, alt) =>
    `<video data-src="${src}" poster="${poster(src)}" muted loop playsinline preload="none" aria-label="${alt}"></video>`;

  // featured work: media + what I built + where it ran
  const feat = EPISODES.map((e, i) => ({ e, i })).filter((x) => x.e.featured);
  document.getElementById("cards").innerHTML = feat.map(({ e, i }) => {
    const m = e.media[0];
    const thumb = m.vid ? vid(m.vid, m.cap) : `<img src="${m.img}" alt="${m.cap}" loading="lazy" decoding="async">`;
    return `<article class="card reveal">
      <a class="thumb" href="viewer.html#ep${i}">${thumb}<span class="cap">${m.cap}</span></a>
      <div class="body">
        <p class="when">${e.when} · ${e.where.split(" · ")[1] || e.where}</p>
        <h3>${e.title}</h3>
        <p>${e.summary}</p>
        <dl class="bd"><dt>built</dt><dd>${e.built}</dd><dt>ran on</dt><dd>${e.deployed}</dd></dl>
        <p class="links"><a href="viewer.html#ep${i}">details →</a>${e.links.map((l) => `<a href="${l.u}">${l.t} ↗</a>`).join("")}</p>
      </div>
    </article>`;
  }).join("");

  // earlier work: one line each
  document.getElementById("earlier").innerHTML = EPISODES.map((e, i) => ({ e, i })).filter((x) => !x.e.featured).map(({ e, i }) =>
    `<a class="row reveal" href="viewer.html#ep${i}"><span class="when">${e.when}</span><b>${e.title}</b><span>${e.oneliner}</span></a>`).join("");

  // repos: the code is at the core of the page
  document.getElementById("repos").innerHTML = REPOS.map((r) => `
    <a class="repo reveal" href="https://github.com/ravikola02/${r.name}">
      <p class="role">${r.role}</p>
      <h3>${r.name}</h3>
      <p>${r.desc}</p>
      <p class="meta"><span class="lang">${r.lang}</span>${r.stars ? `<span>★ ${r.stars}</span>` : ""}<span class="go">view repo ↗</span></p>
    </a>`).join("");

  // range heatmap: channels x episodes
  const heat = document.getElementById("heat");
  heat.style.setProperty("--cols", EPISODES.length);
  let h = `<div></div>` + EPISODES.map((e, i) =>
    `<a class="col-h" href="viewer.html#ep${i}"><b>${e.from.slice(0, 4)}</b><span>${e.title}</span></a>`).join("");
  CHANNELS.forEach((c, r) => {
    h += `<div class="row-h">${c}</div>` + EPISODES.map((e, i) =>
      `<a class="cell${r === CHANNELS.length - 1 ? " own" : ""}" href="viewer.html#ep${i}" style="--v:${e.ch[r]};--d:${(r * EPISODES.length + i) * 25}ms" title="${c} · ${e.title}: ${e.ch[r]}"></a>`).join("");
  });
  heat.innerHTML = h;

  // reveal on scroll + lazy video play/pause
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const vio = new IntersectionObserver((ents) => ents.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: "200px" });
  document.querySelectorAll("video[data-src]").forEach((v) => vio.observe(v));

  // nav shadow after scrolling
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), { passive: true });
})();
