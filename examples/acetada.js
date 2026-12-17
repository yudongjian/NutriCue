window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.acetada = [
  {
    "dataset": "ACETADA",
    "id": "acetada_0537",
    "title": {
      "zh": "水波蛋配吐司",
      "en": "Poached eggs with toast"
    },
    "image": "assets/examples/toast.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "ACETADA 餐前照片 · 参考值根据实测份量和 AUSNUT 食物成分数据计算。",
      "en": "ACETADA pre-meal photograph. Nutrient references use the measured portions and AUSNUT food composition data."
    },
    "metrics": {
      "mass": [
        646.9,
        580.0,
        610.7
      ],
      "energy": [
        591.5,
        890.0,
        739.0
      ],
      "protein": [
        23.6,
        32.0,
        29.1
      ],
      "fat": [
        33.7,
        45.0,
        32.3
      ],
      "carb": [
        44.9,
        88.0,
        64.1
      ]
    },
    "note": {
      "zh": "水波蛋配吐司这份早餐的能量参考值为 591.5 kcal。直接预测与 NutriCue 均偏高，绝对误差从 298.5 降至 147.5 kcal。",
      "en": "Both estimates exceeded the breakfast’s reference energy of 591.5 kcal. NutriCue reduced the absolute error from 298.5 to 147.5 kcal."
    }
  },
  {
    "dataset": "ACETADA",
    "id": "acetada_0090",
    "title": {
      "zh": "鸡肉寿司配水果沙拉",
      "en": "Chicken sushi with fruit salad"
    },
    "image": "assets/examples/sushi.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "ACETADA 餐前照片 · 参考值根据实测份量和 AUSNUT 食物成分数据计算。",
      "en": "ACETADA pre-meal photograph. Nutrient references use the measured portions and AUSNUT food composition data."
    },
    "metrics": {
      "mass": [
        585.9,
        450.0,
        611.9
      ],
      "energy": [
        331.6,
        420.0,
        377.1
      ],
      "protein": [
        11.1,
        18.0,
        14.4
      ],
      "fat": [
        1.7,
        12.0,
        8.1
      ],
      "carb": [
        64.5,
        65.0,
        64.4
      ]
    },
    "note": {
      "zh": "这份寿司和水果沙拉的重量参考值为 585.9 g。NutriCue 将估重的绝对误差从 135.9 降至 26.0 g，能量的绝对误差也从 88.4 降至 45.5 kcal。",
      "en": "For the chicken sushi with fruit salad, NutriCue reduced the absolute mass error from 135.9 to 26.0 g and the absolute energy error from 88.4 to 45.5 kcal."
    }
  },
  {
    "dataset": "ACETADA",
    "id": "acetada_0317",
    "title": {
      "zh": "泰式罗勒鸡配水果沙拉",
      "en": "Thai basil chicken with fruit salad"
    },
    "image": "assets/examples/basil.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "ACETADA 餐前照片 · 参考值根据实测份量和 AUSNUT 食物成分数据计算。",
      "en": "ACETADA pre-meal photograph. Nutrient references use the measured portions and AUSNUT food composition data."
    },
    "metrics": {
      "mass": [
        838.9,
        520.0,
        735.1
      ],
      "energy": [
        658.3,
        680.0,
        649.3
      ],
      "protein": [
        57.3,
        32.0,
        38.9
      ],
      "fat": [
        35.5,
        24.0,
        24.2
      ],
      "carb": [
        22.8,
        85.0,
        74.9
      ]
    },
    "note": {
      "zh": "NutriCue 的能量估计为 649.3 kcal，与参考值 658.3 kcal 相差 9.0 kcal。碳水化合物估计仍偏高，预测为 74.9 g，参考值为 22.8 g。",
      "en": "NutriCue estimated 649.3 kcal, within 9.0 kcal of the 658.3 kcal reference. The carbohydrate estimate remained high at 74.9 g against a reference of 22.8 g."
    }
  }
];
