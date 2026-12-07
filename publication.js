(() => {
  const lang = () => document.documentElement.lang.startsWith("en") ? "en" : "zh";
  const code = document.getElementById("bibtex-entry");
  const status = document.getElementById("copy-status");
  function render() {
    window.renderModelTables(lang());
    status.textContent = "";
  }
  document.getElementById("copy-citation").addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      copied = true;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand("copy"); } catch {}
      if (copied) selection.removeAllRanges();
    }
    const messages = copied
      ? {en: "Copied.", zh: "已复制。"}
      : {en: "BibTeX selected. Use your device’s Copy command.", zh: "已选中 BibTeX，请使用设备的复制功能。"};
    status.textContent = messages[lang()];
  });
  function revealAnchor() {
    const target = document.getElementById(location.hash.slice(1));
    const details = target?.closest("details");
    if (details) details.open = true;
  }
  window.addEventListener("hashchange", revealAnchor);
  window.addEventListener("nutricue:language", render);
  render();
  revealAnchor();
})();
