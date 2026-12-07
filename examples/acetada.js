window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.acetada = [
  {
    "dataset": "ACETADA",
    "id": "acetada_0521",
    "model": "Qwen3.5-9B",
    "title": {
      "zh": "水波蛋配吐司",
      "en": "Poached egg with toast"
    },
    "image": "assets/examples/ace-0521.webp",
    "source": {
      "zh": "餐前实测总重 348.5 g，包含水波蛋、吐司、黄油及 250.5 g 馥芮白咖啡。营养参考值根据实测份量与 AUSNUT 食物成分表换算。",
      "en": "The measured serving of 348.5 g includes a poached egg, toast, butter and a 250.5 g flat white. Nutrient references use the measured portions and AUSNUT food composition data."
    },
    "metrics": {
      "mass": [
        348.5,
        185,
        412.5
      ],
      "energy": [
        372.5843690248566,
        240,
        412.86349570706676
      ],
      "protein": [
        17.2244,
        12,
        15.752868116709308
      ],
      "fat": [
        19.2616,
        14,
        21.63746558357135
      ],
      "carb": [
        31.9123,
        22,
        36.400958279147154
      ]
    },
    "note": {
      "zh": "直接预测将这份早餐估为 240.0 kcal，NutriCue 估为 412.9 kcal，更接近 372.6 kcal 的参考值。蛋白质估计由 12.0 g 调整到 15.8 g，参考值为 17.2 g。",
      "en": "Direct prompting estimated 240.0 kcal. NutriCue estimated 412.9 kcal, closer to the 372.6 kcal reference. The protein estimate moved from 12.0 to 15.8 g against a reference of 17.2 g."
    }
  },
  {
    "dataset": "ACETADA",
    "id": "acetada_0598",
    "model": "Qwen3.5-9B",
    "title": {
      "zh": "鸡肉寿司卷",
      "en": "Chicken sushi rolls"
    },
    "image": "assets/examples/ace-0598.webp",
    "source": {
      "zh": "餐前实测份量包含鸡肉寿司、水果沙拉、酱油、腌姜及 245.4 g 可乐。营养参考值由实测份量与 AUSNUT 食物成分表换算。",
      "en": "The measured serving includes chicken sushi, fruit salad, soy sauce, pickled ginger and 245.4 g of cola. Nutrient references use the measured portions and AUSNUT food composition data."
    },
    "metrics": {
      "mass": [
        608.8,
        385,
        653.9
      ],
      "energy": [
        476.8769120458891,
        412,
        489.0169218025157
      ],
      "protein": [
        15.2541,
        18.5,
        12.683575488128714
      ],
      "fat": [
        2.0238,
        14.2,
        10.203979272434115
      ],
      "carb": [
        96.8547,
        52.3,
        78.60826833416476
      ]
    },
    "note": {
      "zh": "能量估计从 412.0 调整到 489.0 kcal，接近 476.9 kcal 的参考值。整餐重量的绝对误差也从 223.8 g 降至 45.1 g。",
      "en": "The energy estimate changed from 412.0 to 489.0 kcal, closer to the reference of 476.9 kcal. Absolute error in meal mass fell from 223.8 to 45.1 g."
    }
  },
  {
    "dataset": "ACETADA",
    "id": "acetada_0519",
    "model": "Qwen3.5-9B",
    "title": {
      "zh": "菠菜奶酪意式面卷",
      "en": "Spinach and ricotta cannelloni"
    },
    "image": "assets/examples/ace-cannelloni.webp",
    "source": {
      "zh": "按参与者划分的测试集。餐前实测重量包括面卷 380.7 g 和蒸蔬菜 143.8 g。营养参考值由实测份量与 AUSNUT 成分表换算。",
      "en": "Participant-held-out test set. The measured portions were 380.7 g of cannelloni and 143.8 g of steamed vegetables. Nutrient references use measured portions and AUSNUT composition data."
    },
    "metrics": {
      "mass": [
        524.5,
        420,
        577.7
      ],
      "energy": [
        519.9467017208412,
        580,
        515.4342219415347
      ],
      "protein": [
        33.7717,
        22,
        26.833509241995362
      ],
      "fat": [
        16.6577,
        28,
        22.15227174829787
      ],
      "carb": [
        49.008,
        65,
        61.188021782663704
      ]
    },
    "note": {
      "zh": "能量参考值为 519.9 kcal。直接预测高估至 580.0 kcal，NutriCue 估为 515.4 kcal，距参考值约 4.5 kcal。",
      "en": "Direct prompting estimated 580.0 kcal against a reference of 519.9 kcal. NutriCue estimated 515.4 kcal, about 4.5 kcal below the reference."
    }
  }
];
