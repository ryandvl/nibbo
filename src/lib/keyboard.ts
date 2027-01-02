export function getKeyCombo(event: KeyboardEvent): string {
  return [
    (event.ctrlKey || event.metaKey) && "ctrl",
    event.altKey && "alt",
    event.shiftKey && "shift",
    event.key.toLowerCase(),
  ]
    .filter(Boolean)
    .join("+");
}

export const verticalSteps = new Map([
  ["ArrowDown", 1],
  ["ArrowUp", -1],
  ["j", 1],
  ["k", -1],
]);
