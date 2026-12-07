window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.omni8k = [
  {
    "dataset": "OmniFood8K",
    "id": "134",
    "title": {
      "zh": "中式米饭套餐",
      "en": "Chinese rice plate"
    },
    "image": "assets/examples/omni8k.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 134 · 相机 4",
      "en": "OmniFood8K test set · Meal 134 · Camera 4"
    },
    "metrics": {
      "mass": [
        135.0,
        210.0,
        185.0034955379429
      ],
      "energy": [
        229.32268471173376,
        245.0,
        227.37425149690472
      ],
      "protein": [
        6.33889617462085,
        9.0,
        7.740842765022084
      ],
      "fat": [
        16.1094199271454,
        8.0,
        19.334912451952473
      ],
      "carb": [
        15.0043854466936,
        38.0,
        33.41157213279394
      ]
    },
    "note": {
      "zh": "这份米饭套餐的参考能量为 229.3 kcal。直接预测为 245.0 kcal，NutriCue 为 227.4 kcal，绝对误差由 15.7 降至 1.9 kcal。",
      "en": "The rice plate has a reference energy of 229.3 kcal. Direct prompting estimated 245.0 kcal and NutriCue estimated 227.4 kcal, reducing absolute error from 15.7 to 1.9 kcal."
    }
  },
  {
    "dataset": "OmniFood8K",
    "id": "4066",
    "title": {
      "zh": "香煎鱼配炒蛋",
      "en": "Pan-fried fish with scrambled eggs"
    },
    "image": "assets/examples/omni8k-4066.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 4066 · 相机 4",
      "en": "OmniFood8K test set · Meal 4066 · Camera 4"
    },
    "metrics": {
      "mass": [
        137.6,
        145.0,
        135.02763897884657
      ],
      "energy": [
        244.23301954505973,
        185.0,
        249.2363205709074
      ],
      "protein": [
        9.24834785855547,
        18.0,
        13.719852913591232
      ],
      "fat": [
        19.6366521488678,
        8.0,
        15.793279704248285
      ],
      "carb": [
        8.28987118768203,
        12.0,
        9.130932071547324
      ]
    },
    "note": {
      "zh": "这盘鱼配有韭黄炒蛋、海鲜菇和花生。能量参考值为 244.2 kcal，直接预测为 185.0 kcal，NutriCue 为 249.2 kcal。",
      "en": "The fish is served with eggs and yellow chives, mushrooms, and peanuts. Direct prompting estimated 185.0 kcal and NutriCue estimated 249.2 kcal, against a reference of 244.2 kcal."
    }
  },
  {
    "dataset": "OmniFood8K",
    "id": "7686",
    "title": {
      "zh": "西瓜油桃果盘",
      "en": "Watermelon and nectarines"
    },
    "image": "assets/examples/omni8k-7686.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "OmniFood8K 测试集 · 餐食 7686 · 相机 4",
      "en": "OmniFood8K test set · Meal 7686 · Camera 4"
    },
    "metrics": {
      "mass": [
        657.0,
        480.0,
        750.0
      ],
      "energy": [
        352.3343690248566,
        210.0,
        316.0614570760464
      ],
      "protein": [
        6.1236,
        2.0,
        3.2298255760706147
      ],
      "fat": [
        1.6023,
        1.0,
        1.6821973519674862
      ],
      "carb": [
        82.6523,
        54.0,
        78.45761116182413
      ]
    },
    "note": {
      "zh": "这盘水果含有 82.7 g 碳水化合物。NutriCue 的估计从直接预测的 54.0 g 提高到 78.5 g；能量估计也从 210.0 提高到 316.1 kcal，更接近 352.3 kcal 的参考值。",
      "en": "The fruit plate contains 82.7 g of carbohydrate. NutriCue estimated 78.5 g, compared with 54.0 g from direct prompting. Its energy estimate also moved closer to the 352.3 kcal reference, from 210.0 to 316.1 kcal."
    }
  }
];
