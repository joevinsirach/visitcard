(() => {
  const p = window.CV.person;
  const ICONS = {
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9",
    behance: "M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.870 4.870 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.180 2.180 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.080 2.080 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.130 2.130 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z",
    pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  };
  const FILLED = new Set(["behance"]);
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
    a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"${FILLED.has(e.icon) ? ' class="is-filled"' : ""}><path d="${ICONS[e.icon]}"/></svg>`;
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
