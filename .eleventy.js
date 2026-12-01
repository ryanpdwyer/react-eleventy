
// const UpgradeHelper = require("@11ty/eleventy-upgrade-help");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");


module.exports = (function(eleventyConfig) {
    eleventyConfig.setWatchJavaScriptDependencies(false);
    // add support for syntax highlighting
    eleventyConfig.addPlugin(syntaxHighlight);
    // eleventyConfig.addPlugin(UpgradeHelper);
    // Give every markdown heading an id at build time so links like
    // /lit/#other-useful-tools scroll on first load. (bootstrap-toc used to add
    // the ids in the browser, after the browser had already looked for the hash.)
    // The slug rules below copy bootstrap-toc v1.0.1 so the ids are unchanged.
    const tocSlug = (text) => text.trim()
        .replace(/'/gi, "")
        .replace(/[& +$,:;=?@"#{}|^~[`%!'<>\]\.\/\(\)\*\\\n\t\b\v]/g, "-")
        .replace(/-{2,}/g, "-")
        .substring(0, 64)
        .replace(/^-+|-+$/gm, "")
        .toLowerCase();
    eleventyConfig.setLibrary("md", markdownIt({ html: true })
        .use(markdownItAnchor, { slugify: tocSlug, tabIndex: false }));

    eleventyConfig.addPassthroughCopy("img");
    eleventyConfig.addPassthroughCopy("css");
    eleventyConfig.addPassthroughCopy("samples");
    eleventyConfig.addPassthroughCopy("pdf");
    eleventyConfig.addPassthroughCopy("slides");
    eleventyConfig.addPassthroughCopy("ai-talk.pptx");

});
