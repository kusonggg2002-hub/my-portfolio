(function () {
  const P = window.PORTFOLIO;
  const app = document.getElementById("app");
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const logo = '<span class="logo" aria-hidden="true"><span>N</span><span>N</span><span>G</span><span>G</span><span>U</span><span>•</span><span>O</span><span>C</span></span>';

  // ---------- YouTube: hiện thumbnail, bấm mới phát ----------
  // Mở trực tiếp file index.html (file://) thì YouTube chặn trình phát nhúng (lỗi 153),
  // nên khi đó bấm vào sẽ mở video trên YouTube. Chạy qua localhost / hosting thì phát ngay trong trang.
  function ytFacade(id) {
    id = esc(id);
    return `<button class="yt-facade" data-yt="${id}" aria-label="Phát video YouTube">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/mqdefault.jpg'">
      <span class="yt-play" aria-hidden="true"></span></button>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".yt-facade");
    if (!b) return;
    e.stopPropagation();
    const id = b.dataset.yt;
    if (location.protocol === "file:") {
      // YouTube không cho phát nhúng khi mở trực tiếp file (lỗi 153) → hiện hướng dẫn + mở trên YouTube
      if (!b.querySelector(".yt-note")) {
        b.insertAdjacentHTML("beforeend", `<span class="yt-note">Để phát ngay trong trang, hãy mở web bằng file “Mo portfolio.command”.<br><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Hoặc xem trên YouTube ↗</a></span>`);
      }
      return;
    }
    const f = document.createElement("iframe");
    f.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1&origin=${encodeURIComponent(location.origin)}`;
    f.title = "YouTube";
    f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allowFullscreen = true;
    f.style.cssText = "width:100%;height:100%;border:0;display:block";
    b.replaceWith(f);
  }, true);

  // ---------- media ----------
  function mediaItem(m) {
    if (typeof m === "string") m = { src: m };
    const size = m.size ? ` ${m.size}` : "";
    if (m.youtube) {
      return `<div class="yt${size}">${ytFacade(m.youtube)}</div>`;
    }
    if (/\.(mp4|webm|mov)$/i.test(m.src)) {
      return `<div class="${size.trim()}"><video src="${esc(m.src)}" autoplay muted loop playsinline preload="metadata"></video></div>`;
    }
    return `<div class="${size.trim()}"><img src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy"></div>`;
  }
  // Mỗi slide của deck được dựng lại như trong Figma: khung 1920×1080, giữ vị trí, xoay, bo góc, mask và crop ảnh.
  const A = window.ASSETS || {};
  const px = (v) => `${v}px`;
  function mediaEl(md, w, h) {
    const src = A[md.k];
    if (!src) return "";
    let st = "position:absolute;";
    const tr = md.tr;
    if (md.fit === "CROP" && tr && tr.m00 && tr.m11) {
      st += `width:${px(w / tr.m00)};height:${px(h / tr.m11)};left:${px(-tr.m02 / tr.m00 * w)};top:${px(-tr.m12 / tr.m11 * h)};`;
    } else {
      st += `inset:0;width:100%;height:100%;object-fit:${md.fit === "FIT" ? "contain" : "cover"};`;
    }
    if (md.op != null && md.op < 1) st += `opacity:${md.op};`;
    if (/\.(mp4|webm|mov)$/i.test(src)) return `<video src="${esc(src)}" style="${st}" autoplay muted loop playsinline preload="metadata"></video>`;
    return `<img src="${esc(src)}" style="${st}" alt="" loading="lazy">`;
  }
  function boxStyle(o, dx = 0, dy = 0) {
    let st = `left:${px(o.x - dx)};top:${px(o.y - dy)};width:${px(o.w)};height:${px(o.h)};`;
    if (o.m) st += `transform:matrix(${o.m[0]},${o.m[1]},${o.m[2]},${o.m[3]},0,0);`;
    if (o.o != null) st += `opacity:${o.o};`;
    if (o.r != null) st += `border-radius:${typeof o.r === "number" ? px(o.r) : o.r};overflow:hidden;`;
    if (o.clip) st += "overflow:hidden;";
    if (o.bg) st += `background:${o.bg};`;
    return st;
  }
  function children(list) {
    let html = "", i = 0;
    while (i < list.length) {
      const c = list[i];
      if (c.mask) { // mask: các layer phía sau bị cắt theo khung của mask
        const rest = list.slice(i + 1);
        const mst = boxStyle({ ...c, bg: undefined }) + "overflow:hidden;";
        html += `<div class="n" style="${mst}">${rest.map((r) => node(r, c.x, c.y)).join("")}</div>`;
        break;
      }
      html += node(c); i++;
    }
    return html;
  }
  function node(o, dx = 0, dy = 0) {
    if (o.yt) return `<div class="n yt" style="${boxStyle(o, dx, dy)}">${ytFacade(o.yt)}</div>`;
    return `<div class="n" style="${boxStyle(o, dx, dy)}">${o.md ? mediaEl(o.md, o.w, o.h) : ""}${o.c ? children(o.c) : ""}</div>`;
  }
  // ---------- Bỏ các ký hiệu lưới (#) trang trí còn sót từ deck: nhóm chỉ gồm các nét mảnh, không có ảnh/video ----------
  (function stripGridMarks() {
    const hasMedia = (o) => !!(o.md || o.yt) || (o.c || []).some(hasMedia);
    const onlyThin = (o) => o.c && o.c.length ? o.c.every(onlyThin) : (!o.md && !o.yt && Math.min(o.w, o.h) < 3);
    const clean = (list) => list.filter((o) => o.mask || hasMedia(o) || !onlyThin(o)).map((o) => (o.c ? Object.assign(o, { c: clean(o.c) }) : o));
    Object.values(window.MEDIA || {}).forEach((sl) => sl.forEach((x) => { x.c = clean(x.c); }));
  })();

  // ---------- Chỉnh bố cục theo feedback (file Figma "MY port edit") ----------
  (function applyFeedback() {
    const M = window.MEDIA || {};
    const S = (id, n) => (M[id] || []).find((s) => s.slide === n);
    const byKey = (sl, re) => (sl ? sl.c.find((o) => o.md && re.test(A[o.md.k] || "")) : null);
    let s;
    // Venha: 2 slide đầu nền trắng, liền với phần info
    if ((s = S("venha", 10))) { s.bg = "#fff"; s.light = true; }
    // Venha: chia đôi — ảnh thẻ đỏ phủ kín nửa phải, gif (me) căn giữa nửa trái
    if ((s = S("venha", 11))) {
      const gif = byKey(s, /venha-03/), img = byKey(s, /venha-02/);
      if (gif) Object.assign(gif, { x: 166, y: 176 });
      if (img) { Object.assign(img, { x: 960, y: 0, w: 960, h: 1080, clip: true }); img.md = { ...img.md, fit: "CROP", tr: { m00: 0.5, m11: 1, m02: 877 / 1920, m12: 0 } }; }
    }
    // Phỏng Lài: nền đen, chuyển đen trắng + noise
    if ((s = S("phong-lai", 18))) { s.bg = "#000"; s.top = 0; s.h = 1080; s.c.forEach((o) => { if (o.clip) o.y = 242; }); s.fx = "bw"; }
    if ((s = S("phong-lai", 19))) {
      // Bố cục như ảnh mẫu: phác thảo chữ nửa trái, toà nhà nửa phải, thẻ logo căn giữa nửa phải
      const sk = byKey(s, /phong-lai-04/), house = byKey(s, /phong-lai-05/), logoGif = byKey(s, /phong-lai-06/);
      if (sk) { Object.assign(sk, { x: 0, y: 0, w: 960, h: 1080, clip: true }); sk.md = { ...sk.md, fit: "CROP", tr: { m00: 0.5, m11: 1, m02: 0, m12: 0 } }; }
      // ảnh toà nhà có dải đen bên trái (0–545px / 1300px) → chỉ lấy phần toà nhà, phủ kín nửa phải
      if (house) { Object.assign(house, { x: 960, y: 0, w: 960, h: 1080, clip: true }); house.md = { ...house.md, fit: "CROP", tr: { m00: 0.5808, m11: 0.7866, m02: 0.4193, m12: 0.1068 } }; }
      if (logoGif) Object.assign(logoGif, { x: 1140, y: 196 });
      s.c = [sk, house, logoGif].filter(Boolean).concat(s.c.filter((o) => ![sk, house, logoGif].includes(o)));
      s.bg = "#000"; s.fx = "bw";
    }
    // Phỏng Lài: xoá ảnh nhỏ thừa trên danh thiếp
    if ((s = S("phong-lai", 21))) s.c = s.c.filter((o) => !(o.w < 100 && o.md));
    // Phỏng Lài: slide website — nền đen, căn giữa có khoảng thở
    if ((s = S("phong-lai", 26))) { s.bg = "#000"; s.top = 0; s.h = 1080; }
    // MYX: bỏ khối nâu, nền trắng, gif vân gỗ căn giữa
    if ((s = S("myx-brew", 28))) { s.bg = "#fff"; const v = byKey(s, /myx-brew-01/); if (v) v.x = 420; }
    [31, 33].forEach((n) => { if ((s = S("myx-brew", n))) s.bg = "#000"; });
    // Venha / Phỏng Lài: phần dưới nền đen cho đồng bộ
    (M["venha"] || []).forEach((x) => { if (x.slide >= 12) x.bg = "#000"; });
    (M["phong-lai"] || []).forEach((x) => { if (x.slide >= 20) x.bg = "#000"; });
    // Cham Caffe: hàng dưới scale cho thẳng mép với lưới 3 ảnh bên trên
    if ((s = S("cham-caffe", 41))) {
      const g = s.c.find((o) => o.c && o.c.length === 5);
      if (g) {
        const banner = g.c.find((o) => /cham-caffe-05/.test(A[o.md.k] || "")), small = g.c.find((o) => /cham-caffe-04/.test(A[o.md.k] || ""));
        const gap = 396.3 - 381, H = (g.w - gap) / (banner.w / banner.h + small.w / small.h), y = 476 + gap;
        Object.assign(banner, { x: 0, y, w: (banner.w / banner.h) * H, h: H });
        Object.assign(small, { x: g.w - (small.w / small.h) * H, y, w: (small.w / small.h) * H, h: H });
        g.h = y + H; s.h = Math.max(s.h, g.y + g.h - s.top + 80);
      }
    }
    // 116 Days: lưới poster đồng đều 6 cột trong lề 80px, khe 24px; QR đặt ở ô cuối
    if ((s = S("116-days", 77))) {
      const g = s.c.find((o) => o.c && o.c.length > 10), q = s.c.find((o) => o.c && o.c.length === 1 && /116-days-19/.test(A[o.c[0].md && o.c[0].md.k] || ""));
      if (g) {
        const items = g.c.filter((o) => o.md).sort((a, b) => (Math.round(a.y / 100) - Math.round(b.y / 100)) || a.x - b.x);
        const cols = 6, gap = 24, W = 1760, cw = (W - gap * (cols - 1)) / cols, ch = Math.round(cw * 1.4142);
        const cells = items.map((o, i) => ({ x: 80 + (i % cols) * (cw + gap), y: 80 + Math.floor(i / cols) * (ch + gap), w: cw, h: ch, md: { ...o.md, fit: "FILL" } }));
        const n = items.length, rows = Math.ceil((n + (q ? 1 : 0)) / cols);
        if (q) { const i = n, qw = Math.min(cw, 200), qh = qw * 144 / 125, cx = 80 + (i % cols) * (cw + gap), cy = 80 + Math.floor(i / cols) * (ch + gap);
          cells.push({ x: cx + (cw - qw) / 2, y: cy + ch - qh, w: qw, h: qh, md: { ...q.c[0].md, fit: "FIT" } }); }
        const deco = s.c.filter((o) => o !== g && o !== q && !o.md);
        s.top = 0; s.h = 80 * 2 + rows * ch + (rows - 1) * gap; s.c = cells.concat(deco);
      }
    }
    // Video YouTube tràn lề phải → thu về trong lề 80px (giữ tỉ lệ 16:9)
    Object.values(M).forEach((list) => list.forEach((sl) => sl.c.forEach((o) => {
      const v = o.yt ? o : (o.c && o.c.length === 1 && o.c[0].yt ? o : null);
      if (v && v.x + v.w > 1842) { const w = 1840 - v.x, h = w * 9 / 16; if (v.c) { v.c[0].w = w; v.c[0].h = h; } v.w = w; v.h = h; }
    })));
    // 116 Days & Lao Xao: căn giữa hình chính
    if ((s = S("116-days", 76))) { s.bg = "#000"; const v = s.c.find((o) => o.x === 1085); if (v) v.x = (1920 - v.w) / 2; }
    if ((s = S("lao-xao", 78))) { const v = s.c.find((o) => o.x === 684); if (v) v.x = (1920 - v.w) / 2; }
  })();

  function canvas(sl) {
    return `<div class="canvas${sl.fx ? " fx-" + sl.fx : ""}" data-h="${sl.h}" style="--ar:${(1920 / sl.h).toFixed(4)};aspect-ratio:${(1920 / sl.h).toFixed(4)};background:${esc(sl.bg)}">
      <div class="stage" style="--top:${sl.top}">${children(sl.c)}</div></div>`;
  }
  function fitStages() {
    // Single Design: info gọn phía trên + cover lấp phần còn lại của màn hình (như ảnh mẫu)
    document.querySelectorAll(".proj.sec-single:not(.no-info)").forEach((a) => {
      const head = a.querySelector(".head"), fr = a.querySelector(".frame"), c = fr && fr.querySelector(".canvas");
      if (!head || !c) return;
      const wide = window.innerWidth > 800;
      c.classList.toggle("cover-fit", wide);
      c.style.height = wide ? Math.max(260, window.innerHeight - head.offsetHeight) + "px" : "";
    });
    // Mobile · Social Design: bỏ cột ảnh lẻ bên trái, phóng cụm post cho full bề ngang và căn giữa
    const mob = window.innerWidth <= 800;
    document.querySelectorAll(".proj.sec-social .canvas").forEach((c) => {
      const st = c.querySelector(".stage");
      // nếu cả slide nằm trong 1 nhóm (mask) thì xét các phần tử bên trong nhóm đó
      let ns = [...st.children], ox = 0, oy = 0;
      if (ns.length === 1 && ns[0].children.length > 1) { ox = ns[0].offsetLeft; oy = ns[0].offsetTop; ns = [...ns[0].children]; }
      c.querySelectorAll(".m-hide").forEach((n) => n.classList.remove("m-hide"));
      ns.forEach((n) => n.classList.remove("m-hide"));
      c.classList.remove("m-crop"); c.style.height = ""; c.style.aspectRatio = c.style.getPropertyValue("--ar");
      if (!mob) return;
      const top = parseFloat(st.style.getPropertyValue("--top")) || 0;
      const box = (n) => ({ x: ox + n.offsetLeft, y: oy + n.offsetTop, r: ox + n.offsetLeft + n.offsetWidth, b: oy + n.offsetTop + n.offsetHeight });
      const vis = ns.filter((n) => n.offsetWidth > 4 && n.offsetHeight > 4 && n.offsetWidth < 1900);
      const main = vis.filter((n) => box(n).x >= 560);
      if (!main.length) return;
      const side = vis.filter((n) => box(n).r <= 600);
      side.forEach((n) => n.classList.add("m-hide"));
      // các motion/ảnh ở cột trái không bị bỏ: đưa xuống thành 1 hàng riêng ngay dưới cụm post
      if (side.length && !(c.nextElementSibling && c.nextElementSibling.classList.contains("m-motion"))) {
        const row = document.createElement("div");
        row.className = "m-motion"; row.style.setProperty("--n", Math.min(side.length, 3));
        row.innerHTML = side.map((n) => {
          const m = n.querySelector("video, img"); if (!m) return "";
          const ar = (n.offsetWidth / n.offsetHeight).toFixed(4), src = m.getAttribute("src");
          return m.tagName === "VIDEO"
            ? `<div style="aspect-ratio:${ar}"><video src="${src}" autoplay muted loop playsinline preload="metadata"></video></div>`
            : `<div style="aspect-ratio:${ar}"><img src="${src}" alt="" loading="lazy"></div>`;
        }).join("");
        c.after(row);
        row.querySelectorAll("video").forEach((v) => { v.muted = true; v.play().catch(() => {}); });
      }
      const bb = main.map(box).reduce((a, q) => ({ x: Math.min(a.x, q.x), y: Math.min(a.y, q.y), r: Math.max(a.r, q.r), b: Math.max(a.b, q.b) }));
      const y0 = Math.max(bb.y, top), y1 = Math.min(bb.b, top + +c.dataset.h);
      if (y1 <= y0) return;
      const k = c.clientWidth / (bb.r - bb.x);
      c.classList.add("m-crop"); c.style.aspectRatio = "auto"; c.style.height = (y1 - y0) * k + "px";
      c.style.setProperty("--k", k); c.style.setProperty("--dx", -bb.x * k + "px"); c.style.setProperty("--dy", -(y0 - top) * k + "px");
    });
    document.querySelectorAll(".canvas").forEach((c) => {
      const cw = c.clientWidth;
      if (c.classList.contains("m-crop")) return;
      if (c.classList.contains("cover-fit")) {
        const ch = c.clientHeight, sh = +c.dataset.h, k = fr0(c) ? Math.max(cw / 1920, ch / sh) : Math.min(cw / 1920, ch / sh);
        c.style.setProperty("--k", k); c.style.setProperty("--dx", (cw - 1920 * k) / 2 + "px"); c.style.setProperty("--dy", (ch - sh * k) / 2 + "px");
      } else { c.style.setProperty("--k", cw / 1920); c.style.setProperty("--dx", "0px"); c.style.setProperty("--dy", "0px"); }
    });
  }
  const fr0 = (c) => c.closest(".frame") && c.closest(".frame").classList.contains("dark");
  // Trên mobile, thanh địa chỉ ẩn/hiện liên tục bắn "resize" khi lướt: chỉ tính lại khi bề ngang thật sự đổi, gộp vào 1 lần
  const isMobile = matchMedia("(max-width: 800px), (hover: none) and (pointer: coarse)").matches;
  let lastW = window.innerWidth, rzT;
  const onWidth = (fn) => window.addEventListener("resize", () => {
    if (isMobile && window.innerWidth === lastW) return;
    clearTimeout(rzT); rzT = setTimeout(() => { lastW = window.innerWidth; fn(); }, 120);
  });
  const resizers = [];
  onWidth(() => resizers.forEach((f) => f()));
  resizers.push(fitStages);

  function gallery(p, sec) {
    const slides = window.MEDIA && window.MEDIA[p.id];
    // Social giữ nền trắng liền mạch; Branding / Single / Other: dải nền đen thống nhất giữa các slide
    if (slides && slides.length) {
      if (sec && sec.id === "social") return `<div class="slides">${slides.map(canvas).join("")}</div>`;
      // Mỗi slide nằm trong khung cao đúng 1 màn hình. Slide nền trắng (không phủ kín ảnh) → khung trắng; còn lại → khung đen
      const full = (sl) => sl.c.some((o) => (o.md || (o.c && o.c.length)) && !o.m && o.x <= 2 && o.y <= sl.top + 2 && o.x + o.w >= 1918 && o.y + o.h >= sl.top + sl.h - 2);
      const isLight = (sl) => sl.light || (!full(sl) && /^(#fff(fff)?|rgba\(255,255,255,1(\.0+)?\))$/i.test(String(sl.bg).replace(/\s/g, "")));
      return `<div class="slides framed">${slides.map((sl) => `<div class="frame ${isLight(sl) ? "light" : "dark"}">${canvas(sl)}</div>`).join("")}</div>`;
    }
    if (p.media && p.media.length) return `<div class="gallery">${p.media.map(mediaItem).join("")}</div>`;
    return `<div class="gallery"><div class="full placeholder">Ảnh / video dự án sẽ được thêm vào đây</div></div>`;
  }

  // ---------- blocks ----------
  const cover = () => `
    <section class="slide cover" id="top">
      <div class="mega">Portfolio</div>
    </section>`;

  const divider = (id, title) => `
    <section class="slide divider" id="${id}">
      ${logo}
      <div class="mega">${esc(title)}</div>
    </section>`;

  function about() {
    const a = P.about;
    const M = window.MEDIA || {};
    const pic = (k, d) => {
      const find = (o) => (o.md && A[o.md.k]) || (o.c || []).map(find).find(Boolean);
      return (M[k] && M[k][0] && M[k][0].c.map(find).find(Boolean)) || d;
    };
    return `
    ${divider("about", "About me")}
    <section class="slide blue hi" data-sec="About me" data-proj="Son Nguyen">
      <h1 class="mega">Hi · my name is Son<sup>®</sup></h1>
      <img class="portrait" src="${esc(pic("about-portrait", a.portrait))}" alt="Son Nguyen" onerror="this.style.visibility='hidden'">
      <p class="intro"><small>(vn)</small>${esc(a.hello)}</p>
    </section>
    <section class="slide cv" data-sec="About me" data-proj="Son Nguyen">
      <div class="cv-row">
        <h3>Education</h3><span class="lang">(vn)</span>
        <div class="cv-list">${a.education.map((e) => `
          <div class="cv-item"><span class="when">${esc(e.year)}</span><span class="who"><b>${esc(e.place)}</b><br>${esc(e.detail)}</span></div>`).join("")}
        </div>
      </div>
      <div class="cv-row">
        <h3>Work<br>experiences</h3><span class="lang">(vn)</span>
        <div class="cv-list">${a.work.map((w) => `
          <div class="cv-item"><span class="when">${esc(w.time)} <br><i>${esc(w.loc)}</i></span><span class="who"><b>${esc(w.company)}</b><br>${esc(w.title)}</span><span class="desc">${esc(w.desc)}</span></div>`).join("")}
        </div>
      </div>
      <div class="cv-row">
        <h3>Tools</h3><span class="lang">(vn)</span>
        <div class="tools">${a.tools.map((t) => `<span><b>${esc(t.name)}</b><br>${esc(t.level)}</span>`).join("")}</div>
      </div>
    </section>
    <section class="slide blue quote" data-sec="About me" data-proj="Son Nguyen">
      <p class="mega">First you learn the instrument · then you learn the music              then you forget all that s**t and just play.</p>
      <img class="photo" src="${esc(pic("about-quote", a.quoteImage))}" alt="Charlie Parker" onerror="this.style.visibility='hidden'">
      <p class="cap"><span>Charlie</span><span>Parker</span></p>
    </section>`;
  }

  function project(sec, p) {
    const lbl = (t, v, cls) => `<div class="${cls}"><h4>${esc(t)}</h4><p class="swo">${esc(v)}</p></div>`;
    const title = `<div class="c1"><h2>${esc(p.name)}</h2>${p.sub ? `<div class="credit">${esc(p.sub)}</div>` : ""}${p.credit ? `<div class="credit">${esc(p.credit)}</div>` : ""}</div>`;
    const ov = p.overview || [];
    let rows;
    if (p.client) {
      // Branding: Tên | SWO | Year | Client — dòng dưới: Project overview 2 cột, cột 2 thẳng hàng với Year
      rows = title + (p.swo ? lbl("SWO", p.swo, "c2") : `<div class="c2"></div>`) + lbl("Year", p.year, "c3") + lbl("Client", p.client, "c4");
      // Overview chảy liền qua 2 cột cân nhau (cột 2 thẳng hàng với Year) để hai bên dài bằng nhau
      if (ov.length) rows += `<div class="c24 ov ov-cols"><h4>Project overview</h4><div class="flow">${ov.map((t) => `<p>${esc(t)}</p>`).join("")}</div></div>`;
    } else if (ov.length) {
      // Single / Other: Tên + credit | Project overview | SWO, Year xếp chồng
      rows = title + `<div class="c23 ov"><h4>Project overview</h4>${ov.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` +
        `<div class="c4 stack">${p.swo ? lbl("SWO", p.swo, "") : ""}${p.year ? lbl("Year", p.year, "") : ""}</div>`;
    } else {
      // Social: Tên | SWO | — | Year
      rows = title + (p.swo ? lbl("SWO", p.swo, "c23") : `<div class="c23"></div>`) + (p.year ? lbl("Year", p.year, "c4") : "");
    }
    const concept = (p.concept || []).length
      ? `<div class="concept"><div class="text"><h4>${esc(p.conceptTitle || "Brand concept")}</h4>${p.concept.map((t) => `<p>${esc(t)}</p>`).join("")}</div></div>`
      : "";
    return `
    <article class="slide proj sec-${sec.id}${p.dark ? " dark" : ""}${p.noInfo ? " no-info" : ""}${window.MEDIA && window.MEDIA[p.id] && sec.id !== "social" ? " has-black" : ""} " id="${esc(p.id)}" data-sec="${esc(sec.title.replace(" · ", " "))}" data-proj="${esc(p.name)}">
      ${p.noInfo ? "" : `<div class="head"><div class="info">${rows}</div>
      ${concept}</div>`}
      ${gallery(p, sec)}
    </article>`;
  }

  const thanks = () => `
    <section class="slide thanks" id="contact">
      <div>
        <div class="mega">Thank iu</div>
        <p class="contact"><span>Contact</span><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></p>
      </div>
    </section>`;

  // ---------- render ----------
  let html = cover() + about();
  P.sections.forEach((sec) => {
    html += divider(sec.id, sec.title);
    sec.projects.forEach((p) => (html += project(sec, p)));
  });
  html += thanks();
  app.innerHTML = html;

  // ---------- menu ----------
  const menu = document.getElementById("menu");
  const items = [{ id: "about", title: "About me" }].concat(P.sections.map((s) => ({ id: s.id, title: s.title.replace(" · ", " ") })));
  document.getElementById("menuList").innerHTML = items
    .map((it, i) => `<li><a href="#${it.id}">${i + 1} ${esc(it.title)}</a></li>`).join("");
  const closeBtn = document.getElementById("menuClose");
  const toggle = (open) => {
    if (open) { // nút Đóng nằm đúng tâm nút logo
      const r = document.getElementById("logoBtn").getBoundingClientRect();
      closeBtn.style.setProperty("--cx", r.left + r.width / 2 + "px"); closeBtn.style.setProperty("--cy", r.top + r.height / 2 + "px");
    }
    menu.classList.toggle("open", open); document.body.classList.toggle("menu-open", open);
  };
  document.getElementById("logoBtn").addEventListener("click", () => toggle(!menu.classList.contains("open")));
  document.getElementById("menuClose").addEventListener("click", () => toggle(false));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { toggle(false); lb.classList.remove("open"); } });

  // ---------- fit big titles to full width (như trong deck) ----------
  function fit() {
    document.querySelectorAll(".cover .mega, .divider .mega, .thanks .mega, .menu .bottom").forEach((el) => {
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      const target = (el.closest(".thanks") ? 0.86 : 1.0) * document.documentElement.clientWidth;
      el.style.fontSize = (100 * target / w) + "px";
    });
  }
  // Mobile: trích dẫn xanh thành 1 trang full màn hình, cỡ chữ tự co giãn cho câu quote lấp đầy khung
  function fitQuote() {
    const q = document.querySelector(".quote"), m = q && q.querySelector(".mega");
    if (!m) return;
    if (!m.dataset.txt) m.dataset.txt = m.textContent;
    if (window.innerWidth > 800) { m.style.fontSize = ""; m.textContent = m.dataset.txt; return; }
    // giữ cụm "the instrument ·" và "just play." không bị tách dòng trên mobile
    m.textContent = m.dataset.txt.replace(/\s{2,}/g, " ").replace("the instrument · ", "the\u00a0instrument\u00a0· ").replace("just play.", "just\u00a0play.");
    const photoRow = q.querySelector(".photo").offsetHeight + 24;
    const cs = getComputedStyle(q);
    const avail = q.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - photoRow;
    let lo = 20, hi = 160;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2; m.style.fontSize = mid + "px";
      if (m.scrollHeight <= avail && m.scrollWidth <= m.clientWidth + 1) lo = mid; else hi = mid;
    }
    m.style.fontSize = lo * 0.95 + "px"; // chừa biên cho nét chữ (letter-spacing âm làm scrollWidth đo thiếu)
  }
  resizers.push(fitQuote);
  fitStages();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fit(); fitStages(); fitQuote(); });
  resizers.push(fit);

  // ---------- Header đổi theo phần đang xem: tên mục | tên dự án ----------
  const nav = document.querySelector(".nav"), ctxSec = nav.querySelector(".ctx-sec"), ctxProj = nav.querySelector(".ctx-proj");
  function syncHeader() {
    const y = 40; // điểm dò ngay dưới header
    let cur = null;
    for (const el of document.querySelectorAll("#app > section, #app > article")) {
      const r = el.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { cur = el; break; }
    }
    const on = !!(cur && cur.dataset.sec);
    nav.classList.toggle("in-ctx", on);
    if (on) { ctxSec.textContent = cur.dataset.sec; ctxProj.textContent = cur.dataset.proj || ""; }
  }
  let ticking = false;
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { syncHeader(); ticking = false; }); } }, { passive: true });
  resizers.push(syncHeader);
  syncHeader();

  // ---------- Header tự ẩn: hiện ở trang bìa và trang info dự án (cùng About); lướt vào slide ảnh thì trượt lên ẩn đi.
  // Đưa chuột lên mép trên màn hình là hiện lại. ----------
  let hoverTop = false;
  let lastY = window.scrollY, upward = false;
  function syncNavVisible() {
    if (isMobile) {
      // Mobile: lướt xuống thì ẩn header (không đè lên chữ), lướt lên thì hiện lại
      const yy = window.scrollY;
      if (Math.abs(yy - lastY) > 6) { upward = yy < lastY; lastY = yy; }
      nav.classList.toggle("nav-hidden", !(yy < 10 || upward || menu.classList.contains("open")));
      return;
    }
    const y = 40;
    let onInfo = window.scrollY < 10;
    if (!onInfo) for (const el of document.querySelectorAll(".proj .head, .cv, .hi, .quote, .cover")) {
      const r = el.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { onInfo = true; break; }
    }
    nav.classList.toggle("nav-hidden", !(onInfo || hoverTop || menu.classList.contains("open")));
  }
  let navTick = false;
  window.addEventListener("scroll", () => { if (!navTick) { navTick = true; requestAnimationFrame(() => { syncNavVisible(); navTick = false; }); } }, { passive: true });
  document.addEventListener("mousemove", (e) => {
    const t = e.clientY < 90 || (hoverTop && nav.contains(e.target));
    if (t !== hoverTop) { hoverTop = t; syncNavVisible(); }
  });
  document.addEventListener("mouseleave", () => { if (hoverTop) { hoverTop = false; syncNavVisible(); } });
  nav.addEventListener("focusin", () => nav.classList.remove("nav-hidden"));
  syncNavVisible();

  // ---------- Căn nhẹ trang info: chỉ khi dừng cuộn gần đầu trang info của một dự án (lệch < 18% màn hình)
  // thì trượt mượt cho trang info vừa khít màn hình. Slide ảnh và các trang khác cuộn tự nhiên. ----------
  let settleT, settling = false;
  // Mobile: luôn tắt hút trang (cuộn quán tính tự nhiên) và ẩn nút bật/tắt
  let snapOn = !isMobile && localStorage.getItem("snapInfo") !== "off";
  const snapBtn = document.createElement("button");
  snapBtn.className = "snap-toggle";
  const paintSnap = () => { snapBtn.textContent = snapOn ? "Hút trang: Bật" : "Hút trang: Tắt"; snapBtn.setAttribute("aria-pressed", snapOn); };
  paintSnap();
  snapBtn.addEventListener("click", () => { snapOn = !snapOn; localStorage.setItem("snapInfo", snapOn ? "on" : "off"); paintSnap(); });
  // Cụm nút góc dưới phải: "Lên đầu trang" ở trên, "Hút trang info" ở dưới
  const dock = document.createElement("div");
  dock.className = "dock";
  const topBtn = document.createElement("button");
  topBtn.className = "dock-btn to-top"; topBtn.type = "button"; topBtn.setAttribute("aria-label", "Lên đầu trang");
  topBtn.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="lbl">Lên đầu trang</span>';
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  snapBtn.classList.add("dock-btn"); snapBtn.type = "button";
  if (isMobile) dock.append(topBtn); else dock.append(topBtn, snapBtn);
  document.body.appendChild(dock);
  const heads = () => document.querySelectorAll(".proj .head, .cv, .divider");
  window.addEventListener("scroll", () => {
    if (!snapOn || settling) return;
    clearTimeout(settleT);
    settleT = setTimeout(() => {
      const vh = window.innerHeight;
      for (const h of heads()) {
        const t = h.closest(".proj, .cv, .divider").getBoundingClientRect().top;
        // hút mạnh: dừng cuộn trong khoảng ±45% màn hình quanh đầu trang info là kéo về khít
        if (Math.abs(t) > 2 && Math.abs(t) < vh * 0.45) {
          settling = true; window.scrollBy({ top: t, behavior: "smooth" });
          setTimeout(() => (settling = false), 700); break;
        }
      }
    }, 110);
  }, { passive: true });

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- lightbox ----------
  const lb = document.getElementById("lightbox");
  app.addEventListener("click", (e) => {
    const img = e.target.closest(".gallery img, .canvas img");
    if (!img) return;
    lb.querySelector("img").src = img.src;
    lb.classList.add("open");
  });
  lb.addEventListener("click", () => lb.classList.remove("open"));
})();
