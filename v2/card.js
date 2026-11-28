(() => {
  const p = window.CV.person;
  const ICONS = {
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9",
    behance: "M3 6h6a3 3 0 0 1 0 6H3zM3 12h7a3 3 0 0 1 0 6H3zM14 14h7a3.5 3.5 0 1 0-1 3M15 7h5",
    pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("name").textContent = p.name;
  document.getElementById("cv").href = p.cvUrl;
  const qrSvg = Contact.qrSvg(Contact.vcard(p), `QR code : ajouter ${p.name} aux contacts`);
  const zoom = document.getElementById("zoom");
  const qr = document.getElementById("qr");
  qr.innerHTML = qrSvg;
  document.getElementById("zoom-qr").innerHTML = qrSvg;
  qr.addEventListener("click", () => zoom.showModal());
  zoom.addEventListener("click", (e) => { if (e.target === zoom) zoom.close(); });
  document.getElementById("save").addEventListener("click", () => Contact.download(p));

  const link = (e) => {
    const a = Object.assign(document.createElement("a"), { className: "btn", href: e.href });
    if (e.external) Object.assign(a, { target: "_blank", rel: "noopener" });
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[e.icon]}"/></svg>`;
    a.append(e.label);
    if (e.tag) a.append(Object.assign(document.createElement("small"), { textContent: e.tag }));
    const li = document.createElement("li");
    li.appendChild(a);
    return li;
  };

  document.getElementById("rows").append(
    link({ icon: "phone", label: p.phone, tag: "Appeler", href: `tel:${p.phone.replace(/\s/g, "")}` }),
    link({ icon: "mail", label: p.email, tag: "Écrire", href: `mailto:${p.email}` }),
  );

  const place = `${p.city}, ${p.country}`;
  document.getElementById("tiles").append(
    ...p.links.map((url) => {
      const behance = url.includes("behance");
      return link({ icon: behance ? "behance" : "web", label: behance ? "Behance" : "Site web", href: url, external: true });
    }),
    link({ icon: "pin", label: p.city, href: `https://maps.google.com/?q=${encodeURIComponent(place)}`, external: true }),
  );

  const share = document.getElementById("share");
  if (navigator.share) {
    share.hidden = false;
    share.addEventListener("click", () =>
      navigator.share({ title: `${p.name} · ${p.company}`, url: p.cardUrl }).catch(() => {})
    );
  }

  if (reduced) return;

  const card = document.getElementById("pcard");
  const tilt = (e) => {
    const r = card.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    card.classList.add("is-tilting");
    card.style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  };
  const untilt = () => {
    card.classList.remove("is-tilting");
    ["--rx", "--ry", "--mx", "--my"].forEach((v) => card.style.removeProperty(v));
  };
  card.addEventListener("pointermove", tilt);
  card.addEventListener("pointerleave", untilt);
  card.addEventListener("pointercancel", untilt);
  card.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") untilt(); });

  const rand = (min, max) => min + Math.random() * (max - min);
  const drift = (arc) => {
    const duration = rand(30, 50);
    arc.style.transitionDuration = `${duration}s`;
    arc.style.transform =
      `translate(${rand(-12, 12)}vmax, ${rand(-10, 10)}vmax) rotate(${rand(-30, 30)}deg) scale(${rand(.92, 1.08)})`;
    setTimeout(() => drift(arc), duration * 1000);
  };
  const arcs = [...document.querySelectorAll(".holo__arc")];
  arcs.forEach((arc) => requestAnimationFrame(() => drift(arc)));

  const SPEEDS = [0.35, 0.6];
  let frame = 0;
  const parallax = () => {
    frame = 0;
    const y = window.scrollY;
    arcs.forEach((arc, i) => {
      arc.style.translate = `0 ${-y * SPEEDS[i]}px`;
      arc.style.rotate = `${y * 0.04 * (i ? -1 : 1)}deg`;
    });
  };
  window.addEventListener("scroll", () => { frame ||= requestAnimationFrame(parallax); }, { passive: true });
  parallax();
})();
