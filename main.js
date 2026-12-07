(() => {
  const requested = new URL(location.href).searchParams.get("lang");
  let saved;
  try { saved = localStorage.getItem("nutricue-language"); } catch {}
  const defaultLanguage = requested === "en" || requested === "zh" ? requested : (saved === "en" ? "en" : "zh");
  const buttons = [...document.querySelectorAll("[data-language]")];
  const meta = document.querySelector('meta[name="description"]');
  const description = meta.content;
  const originals = [...document.querySelectorAll("[data-en], [data-en-alt], [data-en-aria]")].map(element => ({
    element,
    property: element.hasAttribute("data-en") ? "textContent" : element.hasAttribute("data-en-alt") ? "alt" : "aria-label",
    english: element.dataset.en ?? element.dataset.enAlt ?? element.dataset.enAria,
    chinese: element.hasAttribute("data-en") ? element.textContent : element.getAttribute(element.hasAttribute("data-en-alt") ? "alt" : "aria-label")
  }));
  const localizedLinks = [...document.querySelectorAll("a[data-en-href]")].map(link => ({
    link, zh: link.getAttribute("href"), en: link.dataset.enHref
  }));
  const photo = document.getElementById("case-photo");
  const photoButtons = [...document.querySelectorAll("[data-image-view]")];
  const photos = {
    full: ["assets/meal-photo.webp", "Nutrition5k 测试餐的原始俯视照片", "Original overhead photograph of the Nutrition5k test meal"],
    roi: ["assets/meal-roi.webp", "冻结模型从同一张餐食照片定位并裁剪的食物区域", "Food region located and cropped by the frozen model from the same photograph"]
  };
  let view = "full";
  function setPhoto() {
    const [file, zh, en] = photos[view];
    if (photo.getAttribute("src") !== file) photo.src = file;
    photo.alt = document.documentElement.lang === "en" ? en : zh;
    photoButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.imageView === view)));
  }
  function setLanguage(lang, remember) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    meta.content = lang === "en" ? "Explore how NutriCue estimates food mass and nutrients from a single meal image, with photographed meals from Nutrition5k, OmniFood8K and ACETADA." : description;
    for (const {element, property, english, chinese} of originals) {
      const value = lang === "en" ? english : chinese;
      if (property === "textContent") element.textContent = value;
      else element.setAttribute(property, value);
    }
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === lang)));
    for (const {link, zh, en} of localizedLinks) link.href = lang === "en" ? en : zh;
    for (const link of document.querySelectorAll("[data-framework]")) {
      link.href = "assets/paper-framework-" + lang + ".pdf";
      if (link.hasAttribute("download")) link.download = "NutriCue-framework-" + lang + ".pdf";
    }
    document.getElementById("framework-image").src = "assets/framework-" + lang + ".webp";
    document.querySelector("[data-trace-figure]").href = lang === "en" ? "assets/framework.pdf" : "assets/framework-zh.pdf";
    setPhoto();
    if (remember) {
      try { localStorage.setItem("nutricue-language", lang); } catch {}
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
