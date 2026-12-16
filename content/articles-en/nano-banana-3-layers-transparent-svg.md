---
slug: nano-banana-3-layers-transparent-svg
title: One image, three layers: Nano Banana 3 splits background, objects and text
desc: Google released Nano Banana 3 on December 8. We checked what Google's posts and press coverage say about layers, object edits, transparent backgrounds and SVG output, and why we could not list a price.
tag: AI Design
---

One flat image becomes three layers: background, objects and text. That is the line in Google's Nano Banana 3 announcement of December 8 that matters most to designers. Until now an image model returned a single flat picture, and if one word was wrong you re-rolled the whole thing or redid the text in Photoshop. This model aims at that gap.

Google also opened a redesigned image screen in the Gemini app the same day, at gemini.google.com/images. What follows comes from two Google blog posts plus TechCrunch and 9to5Google.

※ We read two Google posts and two news reports. We did not find an API doc or pricing page and did not test the model ourselves, so we make no claim about how cleanly layers separate.

![Nano Banana 3 model page (source: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/, captured 2026-12-09)](https://designrefs.com/articles/img/nano-banana-3-layers-transparent-svg-shot1.webp)
## Four editing features Google lists

| Feature | What Google says |
|---|---|
| Layers | Splits a flat image into background, object and text layers and fills in hidden areas so each can be edited |
| Object selection | Pick one object with a tap, doodle or prompt; the rest of the scene stays unchanged |
| Color and type | Recolor objects with a hex code and restyle text by naming a font |
| Transparent background | Make stickers, icons and assets with transparent backgrounds, or extract a subject from an existing image |

※ Source: [Google, Nano Banana 3 model page](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) (checked 2026-12-09)

Hex codes and font names echo how design systems already talk. Google does not name PNG as the transparent format. TechCrunch adds that the model can separate a subject into icons and stickers.

## Where SVG comes from

Google's page says to request SVG output in the API or Google Flow, giving a layered vector file with live editable text and scene-aware effects. 9to5Google says the same. TechCrunch describes SVG export more broadly, and we could not confirm from Google whether the Gemini app offers it.

In October we opened the [Nano Banana 2.1 price list](https://designrefs.com/articles/nano-banana-2-1-designers/) and found 4K was not half price. We cannot repeat that exercise here: Google's page gives no figures and only mentions paid API tiers and subscriptions. Prices that turned up in search could not be checked against an official page, so we left them out.

## Where you can use it

| Route | Condition |
|---|---|
| Gemini app, Google Search, Gemini Notebook | Users 18 and older |
| Google Pics, Docs, Slides, Drive | AI Pro, Ultra, AI Pro for Education, select Workspace Business and Enterprise |
| Google Flow | Extra tools for AI Pro and Ultra |
| Gemini API, AI Studio | Paid API tier |
| Third parties | Adobe, Figma (Weave), Comfy and Unreal Engine are named by Google |

※ Source: Google model page, [Google, Gemini app image experience](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/), [9to5Google](https://9to5google.com/2026/12/08/nano-banana-3-launch/) (checked 2026-12-09)

Figma's presence is worth a note. How credits are charged when you call a model inside Figma is covered in our [Weave models piece](https://designrefs.com/articles/figma-mcp-weave-models-credits/). We could not confirm under what terms Nano Banana 3 joins that list.

## What changes in the app

The Gemini app post focuses on the image screen more than layers.

- A gallery of templates and styles you can apply
- Up to four images at once, ten for AI Pro and Ultra
- Custom styles from reference images or saved colors and fonts, called with @name and shareable
- Every output carries an invisible SynthID watermark and C2PA Content Credentials

Calling a style with @name could spare you from retyping brand colors and fonts. The C2PA data also matters if you hand AI output to clients. Whether it survives export or transfer to other tools is not stated.

## Two accounts that disagree

- Upscaling: Google's page says native 1K and 2K with upscaling to 4K and 8K; 9to5Google says up to 8K
- Layers: the model page and reports mention them, but the Gemini app post does not use the word, so we cannot say the app screen can split layers
- Status: one outlet describes a staged rollout, while Google and others treat it as a full launch

We followed Google's wording. Whether layer splitting works in the app is something you have to open and check.

## Three tests worth running

Google gives no sample prompts. These are our own tests built from the feature list.

1. Split a banner with text into layers and check whether the text layer arrives as live text
2. Recolor one object with a hex code and see whether shadows and the rest of the scene hold
3. Export an icon set on a transparent background and place it on white and dark backgrounds to inspect the edges

The third matters most, because rough edges on a transparent cutout show immediately. Google gives no quality numbers for it.

## Still blank

- Price: we found no official figure
- Daily limits: not stated by Google or the reports
- Layer count and file format: how layers are downloaded is not described
- Availability in Korea: regions are not mentioned

※ Sources

- [Google: Introducing Nano Banana 3 and a fresh new image experience in Gemini (2026-12-08)](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)
- [Google: Nano Banana 3 model page](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [TechCrunch (2026-12-08)](https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/)
- [9to5Google (2026-12-08)](https://9to5google.com/2026/12/08/nano-banana-3-launch/)
