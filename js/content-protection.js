// Cancel native copying, including shortcuts and menu actions, without
// changing the clipboard or interfering with links and form controls.
function preventContentCopy(event) {
  const target = event.target;
  if (target instanceof HTMLElement &&
      (target.isContentEditable || target.matches('input, textarea'))) return;
  event.preventDefault();
}

document.addEventListener('copy', preventContentCopy, true);
document.addEventListener('cut', preventContentCopy, true);
