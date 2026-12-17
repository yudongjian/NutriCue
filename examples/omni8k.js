window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.omni8k = [
  {
    "dataset": "OmniFood8K",
    "id": "1865",
    "title": {
      "zh": "煎蛋配米饭",
      "en": "Rice with a fried egg"
    },
    "image": "assets/examples/rice.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 1865 · 论文图 3(b)",
      "en": "OmniFood8K test set · Meal 1865 · Figure 3(b)"
    },
    "metrics": {
      "mass": [
        148.0,
        210.0,
        157.7
      ],
      "energy": [
        366.4,
        320.0,
        353.2
      ],
      "protein": [
        9.8,
        18.0,
        9.4
      ],
      "fat": [
        27.2,
        14.0,
        26.6
      ],
      "carb": [
        21.5,
        32.0,
        18.2
      ]
    },
    "note": {
      "zh": "这份煎蛋米饭的脂肪参考值为 27.2 g。NutriCue 估计为 26.6 g，直接预测为 14.0 g。",
      "en": "The rice and fried egg had a reference fat content of 27.2 g. NutriCue estimated 26.6 g, compared with 14.0 g from direct prompting."
    }
  },
  {
    "dataset": "OmniFood8K",
    "id": "3260",
    "title": {
      "zh": "鲜虾配米饭和青菜",
      "en": "Prawns with rice and greens"
    },
    "image": "assets/examples/prawns.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 3260 · 论文图 3(b)",
      "en": "OmniFood8K test set · Meal 3260 · Figure 3(b)"
    },
    "metrics": {
      "mass": [
        232.5,
        280.0,
        224.5
      ],
      "energy": [
        292.0,
        320.0,
        311.1
      ],
      "protein": [
        6.3,
        22.0,
        6.9
      ],
      "fat": [
        17.8,
        8.0,
        20.2
      ],
      "carb": [
        26.7,
        45.0,
        29.5
      ]
    },
    "note": {
      "zh": "直接预测将这份餐食的蛋白质含量估为 22.0 g。NutriCue 估计为 6.9 g，仅比参考值 6.3 g 高 0.6 g。",
      "en": "Direct prompting estimated 22.0 g of protein for this meal. NutriCue estimated 6.9 g, just 0.6 g above the reference of 6.3 g."
    }
  },
  {
    "dataset": "OmniFood8K",
    "id": "7686",
    "title": {
      "zh": "西瓜和油桃",
      "en": "Watermelon and nectarines"
    },
    "image": "assets/examples/fruit.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 7686 · 论文图 3(b)",
      "en": "OmniFood8K test set · Meal 7686 · Figure 3(b)"
    },
    "metrics": {
      "mass": [
        657.0,
        480.0,
        599.2
      ],
      "energy": [
        352.3,
        210.0,
        362.6
      ],
      "protein": [
        6.1,
        2.0,
        4.6
      ],
      "fat": [
        1.6,
        1.0,
        1.2
      ],
      "carb": [
        82.7,
        54.0,
        66.9
      ]
    },
    "note": {
      "zh": "这盘水果的能量参考值为 352.3 kcal。直接预测为 210.0 kcal，NutriCue 为 362.6 kcal。两种方法都低估了水果的总重。",
      "en": "The fruit had a reference energy of 352.3 kcal. Direct prompting estimated 210.0 kcal and NutriCue estimated 362.6 kcal. Both methods underestimated the total mass."
    }
  }
];
