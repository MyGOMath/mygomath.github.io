document.addEventListener("copy", (event) => {
  const selection = window.getSelection();
  if (!event.clipboardData || !selection || selection.isCollapsed) return;

  const parts = [];
  let includesWordmark = false;
  for (let i = 0; i < selection.rangeCount; i++) {
    const part = selection.getRangeAt(i).cloneContents();
    for (const image of part.querySelectorAll("img[data-copy-text]")) {
      image.replaceWith(document.createTextNode(image.dataset.copyText));
      includesWordmark = true;
    }
    parts.push(part);
  }
  if (!includesWordmark) return;

  // Read rendered text so copied headings and paragraphs retain their breaks.
  const buffer = document.createElement("div");
  buffer.setAttribute("aria-hidden", "true");
  buffer.style.cssText = "position:fixed;left:-100000px;top:0;pointer-events:none";
  document.body.append(buffer);
  try {
    const plain = [];
    const rich = [];
    for (const part of parts) {
      buffer.replaceChildren(part);
      plain.push(buffer.innerText);
      rich.push(buffer.innerHTML);
    }
    event.clipboardData.setData("text/plain", plain.join("\n"));
    event.clipboardData.setData("text/html", rich.join("<br>"));
    event.preventDefault();
  } finally {
    buffer.remove();
  }
});
