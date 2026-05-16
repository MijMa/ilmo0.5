import { execSync } from "child_process";

// Script for calculating linear difference gradient between 2 points
// Used for getting css transformation property values for width and height
// First input is element size on mobile in px,
//  second one is bigger screen element size value in px
//The equation is my own, not based on 2 dimensional space

// process.argv looks like: ["node", "script.js", "41", "42"]
const small = Number(process.argv[2]);
const big = Number(process.argv[3]);

const mobilescreen = 390;
const desktopscreen = 1920;

// const liikkumaVali = big - small;
// const nayttoleveysVali = desktopscreen - mobilescreen;

//funktiota voi optimoida muotoon vakio + tuntematon
// const output = `clamp(${small}px, ${small}px + ${liikkumaVali}px * ((100vw - ${mobilescreen}) / ${nayttoleveysVali}), ${big}px);`;


const kulmakerroin = (big - small) / (desktopscreen - mobilescreen);
const leikkauspiste = small - (mobilescreen * kulmakerroin);

const output = `clamp(${small}px, ${leikkauspiste}px + ${kulmakerroin * 100}vw, ${big}px);`;

//Command that saves the result to clipboard automatically
execSync(`echo ${output} | clip`); // Windows example
console.log(output);