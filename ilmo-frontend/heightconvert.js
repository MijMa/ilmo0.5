import { execSync } from "child_process";

// Script for calculating linear difference gradient between 2 points
// A flipped copy of the function inside convertcsswidth.js
// Uses designed browser screen heights and wh instead if screen widths and vw

const small = Number(process.argv[2]);
const big = Number(process.argv[3]);

const mobilescreenHeight = 800;
const desktopscreenHeight = 1080;
const UIHeight = desktopscreenHeight - 153; //the controls on top of browser = ~927

// const liikkumaVali = big - small;
// const nayttoKorkeusVali = desktopscreenHeight - mobilescreenHeight;

// const output = `clamp(${small}px, ${small}px + ${liikkumaVali}px * ((100vh - ${mobilescreenHeight}) / ${nayttoKorkeusVali}), ${big}px);`;

const kulmakerroin = (big - small) / (UIHeight - mobilescreenHeight);
const leikkauspiste = small - (mobilescreenHeight * kulmakerroin);

const output = `clamp(${small}px, ${leikkauspiste}px + ${kulmakerroin * 100}vh, ${big}px);`;

//Command that saves the result to clipboard automatically
execSync(`echo ${output} | clip`); // Windows example
console.log(output);