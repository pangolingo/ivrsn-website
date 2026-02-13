import { transform } from "lightningcss";
import path from "node:path";
import fs from "node:fs";

export default async function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("img");
  eleventyConfig.addPassthroughCopy("pdf");
  eleventyConfig.addPassthroughCopy("favicon.ico");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy(".htaccess");
  eleventyConfig.addPassthroughCopy("*.png"); // Touch icons
  eleventyConfig.addPassthroughCopy("404.html");

  // minify CSS with LightningCSS
  eleventyConfig.addTemplateFormats("css");
  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",

    // opt-out of Eleventy Layouts
    useLayouts: false,

    compile: compileCSS,
  });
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
