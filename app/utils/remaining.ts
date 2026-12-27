// points restants avant que l'objectif de fin de partie soit atteint
export function remainingLabel(total: number, target: number) {
  return total >= target ? 'atteint' : `reste ${target - total}`
}
