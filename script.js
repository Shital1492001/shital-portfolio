document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.getElementById("copy-btn");
  const emailText = document.getElementById("email-text");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(emailText.innerText).then(() => {
        copyBtn.innerText = "Copied!";
        setTimeout(() => {
          copyBtn.innerText = "Copy";
        }, 2000);
      });
    });
  }
});
