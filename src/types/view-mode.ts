export const viewModes = ["editor", "split", "preview"] as const;

export type TViewMode = (typeof viewModes)[number];
