---
slug: figma-plugin-chatgpt-live-canvas-spec-slides
title: Three login screen options, right inside the ChatGPT chat: Figma's live canvas now opens there
desc: On December 15 the Figma plugin brought the live canvas into ChatGPT, covering design exploration, Specs and FigJam-to-Slides. We follow Figma's blog and OpenAI's plugin page for what works, example prompts and admin setup.
tag: AI Design
---

"Give me three login screen options." You type that into ChatGPT, then open Figma in another window to look at the one you like. Since December 15 that round trip gets shorter, because the Figma plugin opens a live canvas inside the ChatGPT conversation.

This is based on Figma's blog post (December 15), OpenAI's Figma plugin page and Figma's release notes. We haven't connected it ourselves, so we don't judge output quality. We only pass on what the official pages say.

![Figma blog: Explore, design, and build with the Figma plugin in ChatGPT (Source: https://www.figma.com/blog/figma-plugin-in-chatgpt/, captured 2026-12-25)](https://designrefs.com/articles/img/figma-plugin-chatgpt-live-canvas-spec-slides-shot1.webp)
## Talk in the chat, edit on the canvas

The post (by Oscar Watson-Smith and Nile Phillips) opens with "the Figma plugin brings the live canvas into ChatGPT." With a Figma file open you can ask ChatGPT to explore an idea or update a design, select one element so it knows what you mean, or edit directly in Figma.

Teammates can join the same canvas inside ChatGPT to edit, comment and review. The Figma agent organizes comments, summarizes feedback and captures decisions.

The December 15 release note is titled "FigJam, Specs, and Slides, now in ChatGPT": brainstorm in FigJam, align on requirements in Specs, share plans in Slides, all from the chat.

## Four requests from the official page

OpenAI's plugin page lists example prompts.

| Goal | Prompt on the page |
|---|---|
| Brief to screens | Turn our latest product brief in Google Drive into a landing page design with desktop and mobile layouts. |
| Several options | Create 3 options for a login page. |
| Text to storyboard | Convert this user journey text into a storyboard layout with frames for key moments and annotations. |
| Process diagram | Create a FigJam flow diagram for our procurement process from request to approval to payment including decision points. |

※ Source: [OpenAI: Figma plugin](https://openai.com/business/plugins/figma/) (checked 2026-12-25)

The Google Drive brief in the first row echoes the [Figma agent's Drive connector](https://designrefs.com/articles/figma-agent-google-drive-connector/) we covered on November 9.

The page also lists 19 skills, among them figma-design-to-code, figma-generate-design, figma-generate-diagram, figma-code-connect and figma-add-prototyping.

## From three options to one Spec

The blog's first scene is exploration. A designer sets a few directions, makes variations on the canvas and gathers team feedback. The Figma agent organizes the feedback, and ChatGPT writes an implementation Spec from the chosen design and comments.

The Spec covers requirements, design decisions and open questions. The sample prompt asks for the goal, interface details, implementation considerations and open questions, with confirmed decisions kept apart from ideas still under review. That separation matters: when a developer reads a Spec where "decided" and "just discussed" are mixed, the build drifts.

The finished design and Spec links can be shared with a ChatGPT project to implement the feature in code. The Markdown-page-as-briefing idea is the same as in [Figma Specs](https://designrefs.com/articles/figma-specs-markdown-context/) from October 16. The December 17 release note adds text underlines and highlights, @mentions, embedded video, code layers, Figma file links, Cmd+F search and PDF export to Specs.

## From sticky notes to a first deck

The second scene is after a meeting. A team brainstorms on a FigJam board, the agent groups feedback into themes and outlines a presentation, and ChatGPT builds a Figma Slides deck from the board. The sample prompt asks for a short presentation summarizing design directions, feedback and open questions.

It's the board-to-deck flow from our November 26 piece on the [Figma agent in FigJam and Slides](https://designrefs.com/articles/figma-agent-figjam-slides-ga-board-to-deck/), now callable from the chat side.

## If it doesn't show up, ask the admin first

One sentence on OpenAI's page is practical: access depends on the plugin, your plan and workspace settings, and "some connections require admin setup or approval." If blocked, contact your workspace admin.

Setup is three steps.

1. Find the Figma plugin in the plugin directory
2. Install it, review permissions and connect any required apps
3. Start a new chat in ChatGPT or Codex, describe the result and ask it to use plugins

For teams, the December 17 release note is more specific. Admins on Figma Enterprise and Organization plans with SAML SSO can set up the plugin once for their whole team, and the feature is in beta on eligible ChatGPT Business and Enterprise plans. Members then use it under their existing Figma permissions without a separate sign-in.

## A short order to try

1. Swap your current project's name into the login prompt and just watch how three options land on the canvas
2. Select one and ask: "Write a Spec from this option, separating what's decided from what's still under discussion"
3. Read only the "open questions" section first. That's where what the team hasn't settled collects

※ Sources

- [Figma blog: Explore, design, and build with the Figma plugin in ChatGPT (2026-12-15)](https://www.figma.com/blog/figma-plugin-in-chatgpt/)
- [OpenAI: Figma plugin](https://openai.com/business/plugins/figma/)
- [Figma release notes (2026-12-15, 12-17)](https://www.figma.com/release-notes/)
