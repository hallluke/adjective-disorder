/* Build the single-cut A4 sheet from the SAME page renderers as the screen reader. */
(() => {
  "use strict";
  const PRINT_ORDER = [5, 4, 3, 2, 6, 7, 8, 1];
  const sheet = document.createElement("div");
  sheet.id = "print-sheet";
  sheet.setAttribute("aria-hidden", "true");
  document.body.append(sheet);

  function assemblePrintSheet() {
    if (!currentEdition) return;
    const pages = PRINT_ORDER.map((number, index) => {
      const page = createPageElement(number);
      if (index < 4) page.classList.add("print-rotated");
      return page;
    });
    sheet.replaceChildren(...pages);
  }

  document.getElementById("print-edition").addEventListener("click", () => {
    assemblePrintSheet();
    window.print();
  });
  // Ensure the latest seed is used when printing or saving as PDF.
  window.addEventListener("beforeprint", assemblePrintSheet);
  // Also make a direct test hook available for inspecting the assembled DOM.
  window.assembleZinePrintSheet = assemblePrintSheet;
})();
