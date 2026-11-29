/* About modal */
(() => {
  "use strict";

  const dialog = document.getElementById("info-dialog");
  const opener = document.getElementById("open-info");
  const closer = document.getElementById("close-info");

  // Open the modal.
  opener.addEventListener("click", () => {
    dialog.showModal();
  });

  // Close using the × button.
  closer.addEventListener("click", () => {
    dialog.close();
  });

  // Close when clicking outside the dialog.
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      dialog.close();
    }
  });

  // Return keyboard focus to the opener.
  dialog.addEventListener("close", () => {
    opener.focus();
  });
})();
