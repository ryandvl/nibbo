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
