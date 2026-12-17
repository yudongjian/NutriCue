(() => {
  const requested = new URL(location.href).searchParams.get("lang");
  const defaultLanguage = requested === "zh" ? "zh" : "en";
  const buttons = [...document.querySelectorAll("[data-language]")];
  const meta = document.querySelector('meta[name="description"]');
  const englishDescription = meta.content;
  const originals = [...document.querySelectorAll("[data-zh], [data-zh-alt], [data-zh-aria]")].map(element => {
    const property = element.hasAttribute("data-zh") ? "textContent" : element.hasAttribute("data-zh-alt") ? "alt" : "aria-label";
    return {
      element, property,
      english: property === "textContent" ? element.textContent : element.getAttribute(property),
      chinese: element.dataset.zh ?? element.dataset.zhAlt ?? element.dataset.zhAria
    };
  });
  const photo = document.getElementById("case-photo");
  const photoButtons = [...document.querySelectorAll("[data-image-view]")];
  const photos = {
    full: ["assets/examples/meal-254-full.jpg", "OmniFood8K 测试餐 254 的原始俯视照片", "Original overhead photograph of OmniFood8K test meal 254"],
    roi: ["assets/examples/meal-254.webp", "图 4 中展示的食物区域", "Food region shown in Figure 4"]
  };
  let view = "full";
  function setPhoto() {
    const [file, zh, en] = photos[view];
    if (photo.getAttribute("src") !== file) photo.src = file;
    photo.alt = document.documentElement.lang === "en" ? en : zh;
    photoButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.imageView === view)));
  }
  function setLanguage(lang, updateUrl) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    meta.content = lang === "en" ? englishDescription : meta.dataset.zhContent;
    for (const {element, property, english, chinese} of originals) {
      const value = lang === "en" ? english : chinese;
      if (property === "textContent") element.textContent = value;
      else element.setAttribute(property, value);
    }
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === lang)));
    setPhoto();
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      try { history.replaceState(null, "", url); } catch {}
    }
    window.dispatchEvent(new CustomEvent("nutricue:language", {detail:{lang}}));
  }
  for (const button of photoButtons) button.addEventListener("click", () => { view = button.dataset.imageView; setPhoto(); });
  for (const button of buttons) button.addEventListener("click", () => setLanguage(button.dataset.language, true));
  setLanguage(defaultLanguage, false);
})();
