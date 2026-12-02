(() => {
  const p = window.CV && window.CV.person;
  const ICONS = {
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9",
    behance: "M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.870 4.870 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.180 2.180 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.080 2.080 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.130 2.130 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z",
    pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
    whatsapp: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.88 9.88 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24zM8.53 7.53c-.16 0-.43.06-.66.31-.22.26-.87.85-.87 2.07 0 1.22.89 2.39 1 2.56.12.17 1.76 2.67 4.25 3.73 2.07.89 2.5.72 2.95.67.45-.05 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.45-.28-.24-.11-1.45-.71-1.67-.79-.22-.08-.39-.12-.56.12-.16.23-.64.79-.78.95-.14.17-.29.18-.53.06-.24-.12-1.01-.37-1.92-1.18-.71-.64-1.19-1.43-1.33-1.67-.14-.24-.01-.37.1-.48.11-.11.24-.28.36-.42.12-.14.16-.23.24-.39.08-.16.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43-.14 0-.3-.01-.47-.01z",
  };
  const FILLED = new Set(["behance", "whatsapp"]);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toastEl = document.getElementById("toast");
  let toastTimer = 0;

  const digits = (value) => String(value).replace(/\D/g, "");
  const escAttr = (value) =>
    String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const escVcard = (value) => String(value).replace(/[\\;,]/g, (c) => `\\${c}`);
  const isiOS = () =>
    /iP(ad|hone|od)/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const toast = (message) => {
    if (!toastEl) return;
    toastEl.hidden = false;
    toastEl.textContent = message;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-on");
      toastEl.hidden = true;
    }, 2200);
  };

  const copyText = async (value, ok = "Copié") => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        toast(ok);
        return true;
      }
    } catch {}
    try {
      const ta = Object.assign(document.createElement("textarea"), { value });
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand("copy");
      ta.remove();
      if (copied) {
        toast(ok);
        return true;
      }
    } catch {}
    toast("Impossible de copier");
    return false;
  };

  /* vCard 3.0 UTF-8, champs complets pour l'export. Le QR reste compact pour rester scannable. */
  const vcard = (person, { extra = false } = {}) => {
    const tel = person.phone.replace(/\s/g, "");
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "PRODID:-//JSD Global Design//Visitcard//FR",
      `N;CHARSET=UTF-8:${escVcard(person.lastName)};${escVcard(person.firstName)};;;`,
      `FN;CHARSET=UTF-8:${escVcard(person.name)}`,
      person.company && `ORG;CHARSET=UTF-8:${escVcard(person.company)}`,
      `TEL;TYPE=CELL,VOICE:${tel}`,
      `EMAIL;TYPE=INTERNET,WORK:${person.email}`,
      ...(person.links || []).flatMap((url, i) => {
        const n = i + 1;
        const label = /behance/i.test(url) ? "Behance" : "Site web";
        return [`item${n}.URL:${url}`, `item${n}.X-ABLabel:${label}`];
      }),
      `ADR;TYPE=WORK;CHARSET=UTF-8:;;;${escVcard(person.city)};;;${escVcard(person.country)}`,
    ];
    if (extra) {
      const n = (person.links || []).length;
      if (person.cardUrl) {
        lines.push(`item${n + 1}.URL:${person.cardUrl}`, `item${n + 1}.X-ABLabel:Carte de visite`);
      }
      if (person.cvUrl) {
        lines.push(`item${n + 2}.URL:${person.cvUrl}`, `item${n + 2}.X-ABLabel:CV`);
      }
      lines.push(`UID:${person.email}`, `REV:${new Date().toISOString().replace(/\.\d{3}Z$/, "Z")}`);
    }
    lines.push("END:VCARD");
    return lines.filter(Boolean).join("\r\n");
  };

  const downloadVcard = async (person) => {
    const filename = `${person.name.replace(/\s+/g, "-")}.vcf`;
    const blob = new Blob(["\uFEFF" + vcard(person, { extra: true })], { type: "text/vcard;charset=utf-8" });
    const file = new File([blob], filename, { type: "text/vcard;charset=utf-8" });

    if (isiOS() && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: person.name });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const url = URL.createObjectURL(blob);
    if (isiOS()) {
      location.href = url;
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return;
    }

    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast("Fiche contact téléchargée");
  };

  const shareCard = async () => {
    const url = (p && p.cardUrl) || location.href;
    const title = p ? `${p.name} · ${p.company}` : document.title;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: title, url });
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    copyText(url, "Lien copié");
  };

  const svgIcon = (name) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (FILLED.has(name)) svg.classList.add("is-filled");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", ICONS[name]);
    svg.appendChild(path);
    return svg;
  };

  const linkItem = (entry) => {
    const a = Object.assign(document.createElement("a"), { className: "btn", href: entry.href });
    if (entry.external) {
      a.target = "_blank";
      a.rel = entry.me ? "me noopener noreferrer" : "noopener noreferrer";
    }
    a.append(svgIcon(entry.icon), document.createTextNode(entry.label));
    if (entry.tag) {
      const tag = Object.assign(document.createElement("small"), { textContent: entry.tag });
      a.append(tag);
    }
    const li = document.createElement("li");
    li.appendChild(a);
    return li;
  };

  if (!p) {
    toast("Impossible de charger les coordonnées.");
    document.getElementById("share").addEventListener("click", shareCard);
    return;
  }

  document.getElementById("name").textContent = p.name;
  document.getElementById("company").textContent = p.company;
  document.getElementById("cv").href = p.cvUrl;
  if (matchMedia("(pointer: fine)").matches) {
    const hint = document.querySelector(".stage__hint");
    if (hint) hint.innerHTML = "Scannez le QR code pour m'ajouter à vos contacts<br>Cliquez pour l'agrandir";
  }
  document.title = `${p.name} · Carte de visite`;

  const compact = (window.Contact && Contact.vcard ? Contact.vcard(p) : vcard(p));
  const qrLabel = `QR code : ajouter ${p.name} aux contacts`;
  const qrSvg =
    window.Contact && Contact.qrSvg
      ? Contact.qrSvg(compact, escAttr(qrLabel))
      : "";
  const zoom = document.getElementById("zoom");
  const qr = document.getElementById("qr");
  if (qrSvg) {
    qr.innerHTML = qrSvg;
    document.getElementById("zoom-qr").innerHTML = qrSvg;
  }
  qr.addEventListener("click", () => zoom.showModal());
  zoom.addEventListener("click", (e) => {
    if (e.target === zoom) zoom.close();
  });
  document.getElementById("save").addEventListener("click", () => downloadVcard(p));

  const tel = p.phone.replace(/\s/g, "");
  const wa = `https://wa.me/${digits(p.phone)}`;
  const place = `${p.city}, ${p.country}`;

  document.getElementById("rows").append(
    linkItem({ icon: "phone", label: p.phone, tag: "Appeler", href: `tel:${tel}` }),
    linkItem({ icon: "mail", label: p.email, tag: "Écrire", href: `mailto:${p.email}` }),
    linkItem({ icon: "whatsapp", label: "WhatsApp", tag: "Message", href: wa, external: true }),
  );

  document.getElementById("tiles").append(
    ...p.links.map((url) => {
      const behance = /behance/i.test(url);
      return linkItem({
        icon: behance ? "behance" : "web",
        label: behance ? "Behance" : "Site web",
        href: url,
        external: true,
        me: true,
      });
    }),
    linkItem({
      icon: "pin",
      label: p.city,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
      external: true,
    }),
  );

  const share = document.getElementById("share");
  if (!navigator.share) share.setAttribute("aria-label", "Copier le lien de la carte");
  share.addEventListener("click", shareCard);

  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-paused", document.hidden);
  });

  if (reduced) return;

  const card = document.getElementById("pcard");
  const finePointer = matchMedia("(pointer: fine)").matches;
  if (finePointer) {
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
  }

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
