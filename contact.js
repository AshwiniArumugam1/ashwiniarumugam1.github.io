// "Copy email" button on the contact page
const button = document.querySelector(".copy-button");

if (button) {
  const status = document.querySelector(".copy-status");
  const text = document.querySelector(button.dataset.copy).textContent.trim();

  const done = (message) => {
    button.classList.toggle("is-copied", message === "Copied");
    status.textContent = message;
    setTimeout(() => {
      button.classList.remove("is-copied");
      status.textContent = "";
    }, 2000);
  };

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      done("Copied");
    } catch {
      // older browsers or blocked clipboard: select the address so it can be copied by hand
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(button.dataset.copy));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      done("Press Cmd+C to copy");
    }
  });
}
