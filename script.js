// Copies the email address, or selects it if the browser blocks copying.
(() => {
  const button = document.getElementById('copy');
  const email = document.getElementById('email');
  const status = document.getElementById('copy-status');
  let timer;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = button.dataset.copied;
    } catch {
      getSelection().selectAllChildren(email);
      status.textContent = button.dataset.selected;
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 4000);
  });
})();
