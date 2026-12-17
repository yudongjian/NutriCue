(() => {
  const host = document.getElementById("meal-gallery");
  const records = window.NUTRICUE_CASES;
  if (!host || !records) return;
  const groups = Object.fromEntries(Object.entries(records).map(([key,value]) => [key, Array.isArray(value) ? value : [value]]));
  const datasets = ["nutrition5k", "omni8k", "acetada", "metafood3d"].filter(key => groups[key]?.length);
  if (!datasets.length) return;
  const params = new URL(location.href).searchParams;
  let active = datasets.includes(params.get("meal")) ? params.get("meal") : datasets[0];
  const chosen = Object.fromEntries(datasets.map(key => [key, 0]));
  const requested = groups[active].findIndex(item => String(item.id) === params.get("case"));
  if (requested >= 0) chosen[active] = requested;
  const copy = {
    zh: {group:"选择数据集", pick:"选择测试餐", input:"原始餐图", reference:"参考值", direct:"直接预测", metric:"指标",
      model:"骨干模型", table:"模型预测与数据集参考值", legend:"粗体标出绝对误差较小的预测。", metrics:["重量","能量","蛋白质","脂肪","碳水化合物"]},
    en: {group:"Choose a dataset", pick:"Choose a test meal", input:"Original meal photo", reference:"Reference", direct:"Direct", metric:"Target",
      model:"Backbone", table:"Predictions and dataset reference", legend:"Bold marks the prediction with the smaller absolute error.", metrics:["Mass","Energy","Protein","Fat","Carbohydrate"]}
  };
  const keys = ["mass","energy","protein","fat","carb"];
  const datasetBar = document.createElement("div");
  datasetBar.className = "dataset-switch";
  datasetBar.setAttribute("role","group");
  const tablist = document.createElement("div");
  tablist.className = "meal-tabs";
  tablist.setAttribute("role","tablist");
  const panel = document.createElement("div");
  panel.className = "meal-detail";
  panel.id = "meal-detail";
  panel.setAttribute("role","tabpanel");
  panel.tabIndex = 0;
  host.append(datasetBar,tablist,panel);
  for (const key of datasets) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.group = key;
    button.textContent = groups[key][0].dataset;
    button.addEventListener("click", () => {
      if (active === key) return;
      active = key;
      buildMealTabs();
      updateLocation();
      render();
    });
    datasetBar.append(button);
  }
  function buildMealTabs() {
    tablist.replaceChildren();
    for (const [index,item] of groups[active].entries()) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "meal-tab";
      tab.id = "dish-" + active + "-" + item.id;
      tab.setAttribute("role","tab");
      tab.setAttribute("aria-controls",panel.id);
      tab.innerHTML = '<img alt="" loading="lazy"><span><b></b></span>';
      tab.querySelector("img").src = item.image;
      tab.addEventListener("click", () => select(index));
      tab.addEventListener("keydown", event => {
        const count = groups[active].length;
        const moves = {ArrowLeft:(index+count-1)%count, ArrowRight:(index+1)%count, Home:0, End:count-1};
        if (!(event.key in moves)) return;
        event.preventDefault();
        const next = moves[event.key];
        select(next);
        tablist.children[next].focus();
      });
      tablist.append(tab);
    }
  }
  panel.innerHTML = '<figure class="gallery-photo"><div><img loading="lazy"></div><figcaption><span></span><small></small></figcaption></figure><div class="gallery-copy"><h3></h3><p class="gallery-model"></p><table><caption class="gallery-sr"></caption><thead></thead><tbody></tbody></table><p class="gallery-legend"></p><p class="gallery-note"></p><p class="gallery-source"></p></div>';
  function updateLocation() {
    const url = new URL(location.href);
    url.searchParams.set("meal", active);
    url.searchParams.set("case", groups[active][chosen[active]].id);
    try { history.replaceState(null,"",url); } catch {}
  }
  function select(index) {
    chosen[active] = index;
    updateLocation();
    render();
  }
  function render() {
    const lang = document.documentElement.lang === "en" ? "en" : "zh";
    const labels = copy[lang];
    const meals = groups[active];
    const selectedIndex = chosen[active];
    const item = meals[selectedIndex];
    datasetBar.setAttribute("aria-label", labels.group);
    for (const button of datasetBar.children) button.setAttribute("aria-pressed", String(button.dataset.group === active));
    tablist.setAttribute("aria-label",labels.pick);
    Array.from(tablist.children).forEach((tab,i) => {
      const selected = i === selectedIndex;
      tab.setAttribute("aria-selected",String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.querySelector("b").textContent = meals[i].title[lang];
    });
    panel.setAttribute("aria-labelledby",tablist.children[selectedIndex].id);
    const photo = panel.querySelector("img");
    if (photo.getAttribute("src") !== item.image) photo.src = item.image;
    photo.alt = item.title[lang] + " · " + labels.input;
    panel.querySelector("figcaption span").textContent = labels.input;
    panel.querySelector("figcaption small").textContent = item.dataset;
    panel.querySelector("h3").textContent = item.title[lang];
    panel.querySelector(".gallery-model").textContent = labels.model + " · " + item.model;
    panel.querySelector("caption").textContent = labels.table;
    panel.querySelector("thead").innerHTML = "<tr>"+[labels.metric,labels.reference,labels.direct,"NutriCue"].map(label=>'<th scope="col">'+label+'</th>').join("")+"</tr>";
    panel.querySelector("tbody").innerHTML = keys.map((key,index)=>{
      const [reference,direct,ours] = item.metrics[key];
      const ed = Math.abs(direct-reference), eo = Math.abs(ours-reference);
      const unit = key === "energy" ? "kcal" : "g";
      const digits = direct !== ours && direct.toFixed(1) === ours.toFixed(1) ? 2 : 1;
      const cell = (v,better) => better ? "<td><strong>"+v.toFixed(digits)+"</strong></td>" : "<td>"+v.toFixed(digits)+"</td>";
      return '<tr><th scope="row">'+labels.metrics[index]+' <small>('+unit+')</small></th>'+cell(reference,false)+cell(direct,ed<eo)+cell(ours,eo<ed)+'</tr>';
    }).join("");
    panel.querySelector(".gallery-legend").textContent = labels.legend;
    panel.querySelector(".gallery-note").textContent = item.note[lang];
    panel.querySelector(".gallery-source").textContent = item.source[lang];
  }
  buildMealTabs();
  render();
  window.addEventListener("nutricue:language",render);
})();
