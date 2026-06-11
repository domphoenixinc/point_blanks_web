/* Point Blanks — product card rendering */

function teeGraphic() {
  return `
    <svg class="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-28 h-28 opacity-[0.08]" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M30 10 L10 24 L20 38 L30 32 V92 H70 V32 L80 38 L90 24 L70 10 C70 10 64 18 50 18 C36 18 30 10 30 10 Z" fill="currentColor"/>
    </svg>`;
}

function starString(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function productCard(p) {
  const tone = TONE_CLASSES[p.tone];
  const save = p.oldPrice ? Math.round(100 - (p.price / p.oldPrice) * 100) : 0;
  const visual = p.art
    ? `<img src="${p.art}" alt="${p.name}" loading="lazy" class="absolute inset-0 w-full h-full object-contain p-9 sm:p-10 z-[1]">`
    : `<p class="font-display uppercase text-center leading-[1.08] tracking-tight text-[clamp(0.95rem,2.3vw,1.4rem)] whitespace-pre-line px-6 relative z-[1]">${p.slogan}</p>`;
  return `
  <a href="product.html?slug=${p.slug}" class="group block">
    <div class="relative aspect-[4/5] rounded-2xl ${tone.bg} ${tone.text} flex items-center justify-center overflow-hidden lift shadow-pop">
      ${teeGraphic()}
      <span class="absolute top-3 left-3 z-10 ${tone.badge} text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">${p.badge}</span>
      ${save ? `<span class="absolute top-3 right-3 z-10 bg-cream/90 text-ink text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">-${save}%</span>` : ""}
      ${visual}
      <span class="absolute bottom-3 right-3 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-cream text-ink shadow-pop translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      </span>
    </div>
    <div class="mt-3">
      <h3 class="text-sm font-medium leading-snug text-ink/90 group-hover:text-ink transition-colors">${p.name}</h3>
      <div class="mt-1 flex items-center gap-2">
        <span class="font-display text-base">$${p.price.toFixed(2)}</span>
        ${p.oldPrice ? `<span class="text-sm text-ink/35 line-through">$${p.oldPrice.toFixed(2)}</span>` : ""}
      </div>
    </div>
  </a>`;
}

function renderGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.map(productCard).join("");
}
