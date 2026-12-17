window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.nutrition5k = [
  {
    "dataset": "Nutrition5k",
    "id": "dish_1566851584",
    "title": {
      "zh": "芝士披萨配凯撒沙拉",
      "en": "Cheese pizza with Caesar salad"
    },
    "image": "assets/examples/pizza.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1566851584。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1566851584. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        222.0,
        280.0,
        214.9
      ],
      "energy": [
        286.3,
        520.0,
        333.7
      ],
      "protein": [
        13.9,
        22.0,
        14.8
      ],
      "fat": [
        10.9,
        28.0,
        13.9
      ],
      "carb": [
        34.4,
        45.0,
        32.2
      ]
    },
    "note": {
      "zh": "这份披萨配沙拉的能量参考值为 286.3 kcal。直接预测为 520.0 kcal，NutriCue 为 333.7 kcal，绝对误差从 233.7 降至 47.4 kcal。",
      "en": "The pizza and salad had a reference energy of 286.3 kcal. NutriCue estimated 333.7 kcal, bringing the absolute error down from 233.7 to 47.4 kcal."
    }
  },
  {
    "dataset": "Nutrition5k",
    "id": "dish_1560444931",
    "title": {
      "zh": "炒蛋配混合水果",
      "en": "Scrambled eggs with mixed fruit"
    },
    "image": "assets/examples/eggs.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1560444931。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1560444931. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        200.0,
        250.0,
        210.4
      ],
      "energy": [
        112.7,
        180.0,
        167.4
      ],
      "protein": [
        4.3,
        12.0,
        9.2
      ],
      "fat": [
        4.0,
        6.0,
        5.8
      ],
      "carb": [
        16.5,
        24.0,
        17.5
      ]
    },
    "note": {
      "zh": "这份炒蛋和水果共重 200.0 g。直接预测为 250.0 g，NutriCue 为 210.4 g。两种方法都高估了蛋白质含量。",
      "en": "The eggs and fruit weighed 200.0 g. Direct prompting estimated 250.0 g and NutriCue estimated 210.4 g. Both methods overestimated protein."
    }
  },
  {
    "dataset": "Nutrition5k",
    "id": "dish_1564773976",
    "title": {
      "zh": "鸡肉、三文鱼和菠萝",
      "en": "Chicken, salmon and pineapple"
    },
    "image": "assets/examples/chicken.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1564773976。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1564773976. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        463.0,
        320.0,
        398.0
      ],
      "energy": [
        516.1,
        310.0,
        456.8
      ],
      "protein": [
        52.7,
        28.0,
        40.6
      ],
      "fat": [
        22.1,
        8.0,
        23.5
      ],
      "carb": [
        26.4,
        24.0,
        27.3
      ]
    },
    "note": {
      "zh": "这份餐食的脂肪参考值为 22.1 g。直接预测仅为 8.0 g，NutriCue 为 23.5 g，距参考值 1.4 g。",
      "en": "This meal contained 22.1 g of fat. Direct prompting estimated only 8.0 g, while NutriCue estimated 23.5 g, within 1.4 g of the reference."
    }
  }
];
