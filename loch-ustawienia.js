/* ═══════════ USTAWIENIA — to jedyny plik, który trzeba zmieniać przed sesją ═══════════ */
window.LOCH_USTAWIENIA = {

  /* Najbliższa sesja: numer i data.
   * Format daty: rok-miesiąc-dzieńTgodzina:minuta:00+01:00  (zimą +01:00, latem +02:00) */
  sesja: { numer: 5, data: "2026-12-02T18:00:00+01:00" },

  /* Wspólna tabela wyników na serwerze Cloudflare (Worker + baza D1).
   * Wklej tu adres swojego Workera, np. "https://loch-wyniki.twoja-nazwa.workers.dev".
   * Instrukcja krok po kroku: plik INSTRUKCJA-TABELA-WYNIKOW.md.
   * Puste "" = tabela wyłączona, gra działa normalnie bez niej. */
  wyniki: { adres: "https://loch-wyniki.unquadium.workers.dev" }
};
