window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.nutrition5k = [
  {
    "dataset": "Nutrition5k",
    "id": "dish_1566851584",
    "title": {
      "zh": "芝士披萨配凯撒沙拉",
      "en": "Cheese pizza with Caesar salad"
    },
    "image": "assets/examples/nutrition5k.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1566851584。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1566851584. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        222.0,
        280,
        210.0
      ],
      "energy": [
        286.294983,
        520,
        360.2926225604969
      ],
      "protein": [
        13.904001,
        22,
        14.756254196784608
      ],
      "fat": [
        10.867,
        28,
        20.250770349807976
      ],
      "carb": [
        34.366001,
        45,
        29.834437048439252
      ]
    },
    "note": {
      "zh": "这份餐食的能量参考值为 286.3 kcal。直接预测为 520.0 kcal，NutriCue 为 360.3 kcal。蛋白质估计也从 22.0 g 调整为 14.8 g，更接近参考值 13.9 g。",
      "en": "This meal has a reference energy value of 286.3 kcal. Direct prompting predicted 520.0 kcal and NutriCue predicted 360.3 kcal. The protein estimate also moved from 22.0 g to 14.8 g, closer to the 13.9 g reference."
    }
  },
  {
    "dataset": "Nutrition5k",
    "id": "dish_1562776497",
    "title": {
      "zh": "红薯配炒蛋",
      "en": "Sweet potatoes with scrambled eggs"
    },
    "image": "assets/examples/n5k-eggs.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1562776497。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1562776497. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        292.0,
        250,
        280.0
      ],
      "energy": [
        291.832458,
        420,
        386.41796503278255
      ],
      "protein": [
        11.634132,
        18,
        17.032019110142755
      ],
      "fat": [
        13.205418,
        22,
        16.041568336451135
      ],
      "carb": [
        32.771591,
        35,
        31.680204865414414
      ]
    },
    "note": {
      "zh": "这盘红薯、炒蛋和抱子甘蓝实重 292 g。NutriCue 将重量估计从 250 g 调整为 280 g，脂肪估计从 22.0 g 调整为 16.0 g，更接近 13.2 g 的参考值。",
      "en": "The sweet potatoes, scrambled eggs and Brussels sprouts weighed 292 g. NutriCue estimated 280 g, compared with 250 g from direct prompting. Its fat estimate of 16.0 g was also closer to the 13.2 g reference than the direct estimate of 22.0 g."
    }
  },
  {
    "dataset": "Nutrition5k",
    "id": "dish_1567007783",
    "title": {
      "zh": "莓果甜瓜拼盘",
      "en": "Berries and cantaloupe"
    },
    "image": "assets/examples/n5k-fruit.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "Nutrition5k 官方测试集 · 餐食 1567007783。参考值来自该餐的重量和营养标注。",
      "en": "Official Nutrition5k test split · Meal 1567007783. Reference values are the dataset’s meal-level mass and nutrient annotations."
    },
    "metrics": {
      "mass": [
        106.0,
        150,
        115.0
      ],
      "energy": [
        50.0,
        75,
        58.0036439537964
      ],
      "protein": [
        0.879,
        1.5,
        1.1504623523701436
      ],
      "fat": [
        0.352,
        0.5,
        0.3005387869846769
      ],
      "carb": [
        11.94,
        18.0,
        14.938215755357842
      ]
    },
    "note": {
      "zh": "这份水果实重 106 g。直接预测为 150 g，NutriCue 为 115 g；能量估计也从 75.0 kcal 调整为 58.0 kcal，更接近 50.0 kcal 的参考值。",
      "en": "This serving of fruit weighed 106 g. Direct prompting predicted 150 g and NutriCue predicted 115 g. The energy estimate moved from 75.0 to 58.0 kcal, closer to the 50.0 kcal reference."
    }
  }
];
