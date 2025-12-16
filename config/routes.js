import CropCalculator from "../sections/CropCalculator.js";

export const routes = [
  {
    path: "/",
    name: "home",
    component: CropCalculator,
    meta: { title: "Kalkulator Plonowania" },
  },
];
