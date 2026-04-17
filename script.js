const copyBtn = document.getElementById('copyBtn');
const bibtex = document.getElementById('bibtex');

if (copyBtn && bibtex) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      const oldText = copyBtn.textContent;
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = oldText;
      }, 1800);
    } catch (error) {
      copyBtn.textContent = 'Copy failed';
      setTimeout(() => {
        copyBtn.textContent = 'Copy BibTeX';
      }, 1800);
    }
  });
}
