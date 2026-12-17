window.NUTRICUE_CASES = window.NUTRICUE_CASES || {};
window.NUTRICUE_CASES.metafood3d = [
  {
    "dataset": "MetaFood3D",
    "id": "mf3d_1acfa42ecc01c717de121db4",
    "title": {
      "zh": "西兰花",
      "en": "Broccoli"
    },
    "image": "assets/examples/broccoli.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "MetaFood3D · 论文图 3(d)。每张 RGB 图像独立评估。",
      "en": "MetaFood3D · Figure 3(d). Each RGB view was evaluated independently."
    },
    "metrics": {
      "mass": [
        299.0,
        180.0,
        266.8
      ],
      "energy": [
        116.6,
        54.0,
        135.2
      ],
      "protein": [
        7.7,
        4.3,
        10.7
      ],
      "fat": [
        1.0,
        0.6,
        1.0
      ],
      "carb": [
        18.7,
        9.7,
        18.7
      ]
    },
    "note": {
      "zh": "西兰花的实测重量为 299.0 g。直接预测为 180.0 g，NutriCue 为 266.8 g，绝对误差从 119.0 降至 32.2 g。",
      "en": "The broccoli weighed 299.0 g. Direct prompting estimated 180.0 g and NutriCue estimated 266.8 g, reducing the absolute error from 119.0 to 32.2 g."
    }
  },
  {
    "dataset": "MetaFood3D",
    "id": "mf3d_4089c62751b119ae2bd59ead",
    "title": {
      "zh": "热狗",
      "en": "Hot dog"
    },
    "image": "assets/examples/hot-dog.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "MetaFood3D · 论文图 3(d)。每张 RGB 图像独立评估。",
      "en": "MetaFood3D · Figure 3(d). Each RGB view was evaluated independently."
    },
    "metrics": {
      "mass": [
        205.0,
        180.0,
        209.0
      ],
      "energy": [
        635.5,
        290.0,
        505.5
      ],
      "protein": [
        24.0,
        12.0,
        17.2
      ],
      "fat": [
        57.4,
        8.0,
        21.5
      ],
      "carb": [
        5.9,
        45.0,
        38.0
      ]
    },
    "note": {
      "zh": "热狗的重量参考值为 205.0 g，NutriCue 估计为 209.0 g。两种方法均低估了能量，绝对误差从 345.5 降至 130.0 kcal。",
      "en": "NutriCue estimated the hot dog’s mass at 209.0 g, close to the reference of 205.0 g. Both methods underestimated energy, with the absolute error falling from 345.5 to 130.0 kcal."
    }
  },
  {
    "dataset": "MetaFood3D",
    "id": "mf3d_a5eee0657bbbdd4286cc8309",
    "title": {
      "zh": "玉米粒",
      "en": "Corn kernels"
    },
    "image": "assets/examples/corn.webp",
    "model": "Qwen3.5-27B (GPTQ INT4)",
    "source": {
      "zh": "MetaFood3D · 论文图 3(d)。每张 RGB 图像独立评估。",
      "en": "MetaFood3D · Figure 3(d). Each RGB view was evaluated independently."
    },
    "metrics": {
      "mass": [
        228.0,
        150.0,
        202.5
      ],
      "energy": [
        196.1,
        135.0,
        193.4
      ],
      "protein": [
        7.4,
        3.0,
        8.4
      ],
      "fat": [
        3.1,
        1.5,
        2.6
      ],
      "carb": [
        42.5,
        27.0,
        31.8
      ]
    },
    "note": {
      "zh": "这份玉米粒的能量参考值为 196.1 kcal。直接预测为 135.0 kcal，NutriCue 为 193.4 kcal，距参考值 2.7 kcal。",
      "en": "The corn had a reference energy of 196.1 kcal. Direct prompting estimated 135.0 kcal and NutriCue estimated 193.4 kcal, within 2.7 kcal of the reference."
    }
  }
];
