import { transform } from "lightningcss";
import path from "node:path";
import fs from "node:fs";

export default async function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/pdf");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/.htaccess");
  eleventyConfig.addPassthroughCopy("src/*.png"); // Touch icons
  eleventyConfig.addPassthroughCopy("src/404.html");

  // minify CSS with LightningCSS
  eleventyConfig.addTemplateFormats("css");
  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",

    // opt-out of Eleventy Layouts
    useLayouts: false,

    compile: compileCSS,
  });

  return {
    dir: {
      input: "src",
      output: "_site", // Common output directory
    },
  };
}

async function compileCSS(inputContent, inputPath) {
  let parsed = path.parse(inputPath);
  // Don’t compile file names that start with an underscore
  if (parsed.name.startsWith("_")) {
    return;
  }

  let { code } = transform({
    filename: parsed.filename,
    code: Buffer.from(inputContent),
    minify: true,
    sourceMap: false,
  });

  return async () => {
    return code;
  };
}
