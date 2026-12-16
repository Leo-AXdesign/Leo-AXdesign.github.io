---
slug: figma-agent-december-memory-model-effort-queue
title: For anyone who retypes the modal rule in every new chat: Figma's agent gets file memory and an effort dial
desc: On December 15 Figma shipped eight agent updates at once. We cover four that change daily use (file memory, model and effort selection, prompt queue, @Figma in comments) as far as the release note, blog and help pages go.
tag: AI Design
---

One release-note entry holds eight features. Figma posted "December updates to the Figma agent" on December 15. Glass effects, video attachments and skill import get most of the attention, but this piece picks the four that change how you work every day: file memory, model and effort selection, the prompt queue, and tagging @Figma in comments.

They share one theme. They are less about what to ask the agent and more about how much context and how many credits each request carries. If you have ever opened a new chat and retyped "modals in this file use this component," the first one is for you.

※ We read the release note, the linked Figma blog post, two help articles (working with the agent, optimizing AI credits) and the featured-connectors article. These features had not reached our account, so we did not try them. Everything below is what the pages say.

![Figma release notes (source: https://www.figma.com/release-notes/, captured 2026-12-16)](https://designrefs.com/articles/img/figma-agent-december-memory-model-effort-queue-shot1.webp)
## Eight features, sorted by timing

They do not all open at once. Going by the timing in the blog post:

| Feature | Timing | Note |
|---|---|---|
| Glass effects | Today | Applies to interface elements and shapes |
| Prompt queue | Today | Line up follow-up prompts while the agent works |
| Skill import | Today | Users with agent access |
| File memory | Rolling out | Single file only |
| Model and effort selection | Rolling out | Gives control over credit use |
| @Figma in comments | Rolling out | Professional, Organization, Enterprise |
| Video attachments | Rolling out | MP4 |
| Connectors and Community search | Rolling out | Pulls in context from outside tools |

※ Source: [Figma Release Notes, 2026-12-15](https://www.figma.com/release-notes/), [Figma Blog: 9 Figma agent updates](https://www.figma.com/blog/9-figma-agent-updates/) (checked 2026-12-16)

The help article is looser. It says file memory, model and effort selection and tagging in comments are rolling out gradually in Figma Design through January 2027. It also says some features need a paid plan and are not available on the free Starter plan. If you do not see the controls yet, that is expected.

## New chats start from a blank page

Agent conversations are split by chat. The credits help article says a chat's full history is carried forward as context, so long chats make even simple prompts more expensive, and it suggests starting a new chat for unrelated work. The catch is that a new chat is blank. You have to restate earlier decisions.

File memory fills that gap. The help page says the agent can use context from earlier chats in the same design file. Its example is a preference for the modal component, which carries into later chats.

The blog names three kinds of things worth sharing:

- Design system patterns to follow or avoid
- Learnings from research
- Creative directions you have chosen

Memory is limited to one file. Another help line hints at a split: custom skills, once created, are available in every file. Decisions tied to one file could go in memory, and rules that hold everywhere in a skill. That split is our reading of the two pages, not something Figma recommends.

## One dial changes the credit bill

New chats start on Auto. If the picker is available, you can choose a model and an effort level in the sidebar chat or the on-canvas prompt box. The help page's rule is simple: smaller models and lower effort for simple work such as renaming layers or frames, larger models and higher effort for complex work such as multi-screen flows.

The blog's examples are more concrete:

| Task | Suggested setting |
|---|---|
| Bulk layer renames, changing a typeface across screens | Faster model, lower effort |
| Exploring several directions, checking a multi-screen flow against the design system | More capable model, higher effort |

※ Source: [Figma Blog: 9 Figma agent updates](https://www.figma.com/blog/9-figma-agent-updates/) (checked 2026-12-16)

The help page says the picker gives you "more control over your AI credit consumption" and adds that usage also depends on task complexity and the context you provide. The dial alone does not set the bill. The blog says OpenAI and Anthropic models are available now, with more planned.

The credits article also has advice you can use without the picker. Scope your canvas selection to the relevant frame or layer instead of the whole page, and put scope, requirements and the desired end state in the first prompt to cut follow-ups. Check the balance under AI balance in the file's main menu. It connects to our earlier piece on [spreading a month of Figma agent credits](https://designrefs.com/articles/figma-agent-ai-credits-ga/).

## Line up the next prompt while it works

The prompt queue is already live. While the agent works, you can add follow-up prompts, and it runs them in order. You can drag them to reorder. The help page says they run within the same chat.

The blog's example: replace components, then audit button sizes and spacing, then ask for a summary of the migration. It is a way to split work that gets muddled in one long sentence.

There is a difference in grain from the credits article, which says to start a new chat for unrelated work. The queue keeps you in the same chat. A reasonable split is the queue when each step depends on the last, and a new chat when the direction changes entirely. Keep in mind that a longer chat raises context cost, per the credits article.

## A comment thread becomes the instruction

Type @Figma in a comment and the agent reads the discussion and acts. The blog's example is "@Figma try both," which lays out several directions on the canvas when a thread is split between two options. If the requested change is clear, it can make the edit. Reply to one of the agent's review comments with @Figma to apply that suggestion. You can also annotate your own work and tag @Figma to start parallel agent threads.

This is the only item with plans named: Professional, Organization and Enterprise, rolling out over the coming weeks. In teams that review by comment, it shrinks the step where a person reads the thread and then makes the change. If the thread is vague, the agent reads that vagueness too, which is probably why the blog says to tag when the request is clear.

## The other four, and what connectors need

One line each:

- Glass effects: add a glass look to an existing design and adjust frosting and how much the image beneath distorts. A Community playground has examples.
- Video attachments: attach an MP4 so the agent can use the frames and audio as reference. It also had its own entry on December 4.
- Skill import: move skills made in Codex into Figma. The limit is 65K per skill, and a connected agent can compress one that is too big. The blog also suggests a scheduled prompt in Claude Code or Codex to keep them current.
- Connectors and Community search: bring in outside context such as a Notion brief or Google Drive research notes.

Connectors got their own Community browsing entry on December 14. The help article lists 22 featured connectors that Figma vetted for security and privacy, including Notion, Slack, Google Drive, GitHub, Linear, Mobbin, Atlassian, Dovetail and zeroheight. In agent chat, open the menu, choose Connectors, then Manage. You need edit access to the file and an account with the outside service, and write tools are off by default. Each tool can be set to ask before running, always run, or never run. The article warns that outside content can carry prompt injection. The credits article adds a tip: point to the specific file or ticket when you use a connector.

## What to try with what is open today

Memory and the model picker may not be in your account yet. With what is live, a workable order:

1. Split today's tasks into simple and complex. Group the layer-renaming kind of work. When the picker opens, that is the batch to run at low effort.
2. Line up checks that depend on the previous result in the queue. Start a new chat when the direction is different.
3. Count the sentences you retype in every new chat. Ones that apply to one file are memory candidates, and ones that apply to every file are skill candidates.
4. Pick one review-thread comment with a clear change request, and try it first when @Figma in comments opens.

※ Sources

- [Figma Release Notes: December updates to the Figma agent (2026-12-15)](https://www.figma.com/release-notes/)
- [Figma Blog: 9 Figma agent updates](https://www.figma.com/blog/9-figma-agent-updates/)
- [Figma Help Center: Work with the Figma agent in design files](https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files)
- [Figma Help Center: Best practices for optimizing AI credits with the Figma agent](https://help.figma.com/hc/en-us/articles/43707097479575-Best-practices-for-optimizing-AI-credits-with-the-Figma-agent)
- [Figma Help Center: Featured connectors](https://help.figma.com/hc/en-us/articles/35440096186007)
