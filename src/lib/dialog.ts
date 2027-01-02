export async function closeDialog(dialog: HTMLDialogElement | null) {
  if (!dialog?.open || dialog.hasAttribute("data-closing")) return;

  dialog.setAttribute("data-closing", "");

  await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));

  dialog.close();

  dialog.removeAttribute("data-closing");
}
