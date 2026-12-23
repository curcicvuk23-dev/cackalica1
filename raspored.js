function buduci(termini, danas) {
  return termini
    .filter(t => t.datum >= danas)
    .sort((a, b) => (a.datum + a.vreme).localeCompare(b.datum + b.vreme))
}
