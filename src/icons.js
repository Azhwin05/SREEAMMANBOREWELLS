// Clean line icons (24x24 stroke) used across service cards.
const w = (paths) =>
  `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

module.exports = {
  drill: w('<path d="M12 2v13"/><path d="M8 11l4 4 4-4"/><path d="M6 19h12"/><path d="M8 22h8"/>'),
  depth: w('<path d="M12 2v17"/><path d="M8 15l4 4 4-4"/><path d="M4 5h4M4 9h3M4 13h4M16 5h4M17 9h3M16 13h4"/>'),
  factory: w('<path d="M3 21V10l5 3v-3l5 3v-3l5 3v8z"/><path d="M3 21h18"/><path d="M7 21v-3M12 21v-3M17 21v-3"/><path d="M17 7V3h3v7"/>'),
  home: w('<path d="M3 11l9-8 9 8"/><path d="M5 9v12h14V9"/><path d="M10 21v-6h4v6"/>'),
  leaf: w('<path d="M5 21c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 21c4-4 8-8 10-10"/>'),
  clean: w('<circle cx="12" cy="12" r="9"/><path d="M8 12c1.5-2 2.5-2 4 0s2.5 2 4 0"/><path d="M8 16c1.5-2 2.5-2 4 0s2.5 2 4 0"/><path d="M8 8c1.5-2 2.5-2 4 0s2.5 2 4 0"/>'),
  flush: w('<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5"/>'),
  compressor: w('<rect x="3" y="9" width="13" height="9" rx="2"/><circle cx="9.5" cy="13.5" r="2.5"/><path d="M16 12h4M16 15h4M6 9V6h7v3"/>'),
  pump: w('<rect x="9" y="3" width="6" height="13" rx="2"/><path d="M12 16v5"/><path d="M9 7h6M9 10h6"/><path d="M7 21h10"/>'),
  recharge: w('<path d="M12 3s5 6 5 9.5a5 5 0 0 1-10 0C7 9 12 3 12 3z"/><path d="M4 21c2.7-1.5 5.3-1.5 8 0 2.7 1.5 5.3 1.5 8 0"/>'),
  wrench: w('<path d="M14 6a4 4 0 0 0-5.6 4.6L3 16l-1 4 4-1 5.4-5.4A4 4 0 0 0 16 8l-2.5 2.5-2-2L14 6z"/><path d="M15 15l5 5"/>'),
  gauge: w('<path d="M4 19a9 9 0 1 1 16 0"/><path d="M12 15l4-6"/><circle cx="12" cy="15" r="1.6"/>'),
  shield: w('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
  doc: w('<path d="M6 2h9l4 4v16H6z"/><path d="M15 2v4h4"/><path d="M9 12h6M9 16h6"/>'),
  team: w('<circle cx="9" cy="8" r="3.4"/><path d="M2.5 21c.8-4 3.2-6 6.5-6s5.7 2 6.5 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 15c2.8.3 4.5 2 5 5"/>'),
  truck: w('<path d="M2 6h12v11H2z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  clock: w('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  map: w('<path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>')
};
