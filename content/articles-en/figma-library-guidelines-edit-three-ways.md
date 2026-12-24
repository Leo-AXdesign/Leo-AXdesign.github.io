---
slug: figma-library-guidelines-edit-three-ways
title: When one button rule needs changing, Figma library guidelines can now be edited in three places
desc: On December 16 Figma let you edit the guideline files attached to a library in the editor, through the agent, or via MCP. We follow the official docs on file formats, size limits, publishing, and what still doesn't work.
tag: AI Design
---

Ask the agent for a "Place order" button and it may draw a secondary one. If that happens even with a design system connected, check one thing before renaming components: the guidelines file attached to the library.

Figma's release notes added an entry on December 16 saying there are now three ways to manage these files: edit them in the editor, ask the Figma agent to change them, or add, edit and remove them in bulk through MCP, the connection that links Figma to other AI tools.

This is based on Figma's release notes, its help article and an October 23 Figma blog post. We haven't tried it ourselves and don't judge how well the agent follows guidelines.

## What the file is and why the agent reads it

Per the help article, guidelines are Markdown, text or JSON files attached to a published design library. They hold what canvas assets can't show, such as established patterns and anti-patterns. When someone asks the agent to design with the library, the files are passed along automatically in the background.

The Figma blog's example (Wayne Lin, October 23, 2026) is easy to picture: use a primary button for "Place order" and a secondary one for "Back." A component name alone can't tell the agent which button is the lead, so you write it down. Good content includes rules, exceptions, common mistakes and how to choose between similar components.

## Three routes in one table

| Method | How | Good for |
|---|---|---|
| Editor | Open the guideline in the text editor; edits save automatically with a progress indicator | Fixing one sentence or example |
| Figma agent | Name the file and describe the change; review before publishing | Rewording or adding a rule |
| MCP | Add, edit or remove files, several at once | Changing many files in bulk |

※ Sources: [Figma release notes (2026-12-16)](https://www.figma.com/release-notes/), [Figma Help: Add guidelines files to a design library](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library) (checked 2026-12-23)

Renaming, replacing and deleting live in the options menu beside each file, and changes save automatically.

![Guidelines entry in Figma's release notes (source: https://www.figma.com/release-notes/, captured 2026-12-23)](https://designrefs.com/articles/img/figma-library-guidelines-edit-three-ways-shot1.webp)

## Nothing changes until you publish

The most important line in the entry: publish guideline changes with your library before agents use them. The help article says this applies to adding, editing, replacing, renaming and deleting, whichever method you used. Guidelines ship in the same publish as components, variables and styles.

So if you edited a file and the agent still draws by the old rule, check first that you published the library.

## First upload and the limits

The help article's steps:

1. Open the Figma Design file that contains the library
2. Go to Assets > Library > Guidelines, click Upload and choose your files
3. Publish the library

Accepted formats are .md, .txt and .json. Figma suggests three to eight focused files under 100 KB combined, with a hard limit of 200 KB combined per library. In plain text, 100 KB is plenty for a rules memo. The warning to avoid repeating the same guidance across files matters more. Suggested names include overview.md, guidelines.md, components.md, examples.md, anti-patterns.md and best-practices.md.

Plans are Professional, Education (not K-12), Organization and Enterprise, and you need edit access to the file containing the library.

## Three things that don't work yet

- **Using guidelines as context when generating through MCP** is not currently supported. MCP edits the files; it doesn't yet make outside AI tools draw by them
- **Figma Make** manages guidelines separately inside each Make file, and published library guidelines aren't used when creating a Make kit
- **Credits:** prompts that use a library with guidelines may cost more, depending on the model, task complexity and file size

The October blog post adds that guidelines work best for designs made from scratch and are less consistent when editing existing designs, which Figma says it is working to improve.

## Where a rule belongs: guidelines, skills or memory

The December 15 agent update added per-file memory, which [we covered earlier](https://designrefs.com/articles/figma-agent-december-memory-model-effort-queue/) and which applies only to that file. That makes it easy to lose track of where a rule goes, so here is one way to split it.

| Kind of rule | Where it goes |
|---|---|
| Applies to every screen using this library (which button when, banned patterns) | Library guidelines |
| A work sequence the whole team repeats (system audit and so on) | Skill |
| A decision made only in this file | File memory |

※ Sources: [Figma blog (2026-10-23)](https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent/), [tutkit summary of the December agent update](https://www.tutkit.com/en/news/1447-figma-agent-memory-comments-model-selection)

The table combines the two sources and is our own sorting, not a split Figma prescribes.

## A quick pass to try today

If you already have a guidelines file:

1. Pick the component the agent gets wrong most often and check whether the file has a one-line "use this when" for it
2. If not, add that one line in the editor. There's no need to re-upload the whole file
3. Publish, send the same request again and compare

※ Sources

- [Figma release notes](https://www.figma.com/release-notes/)
- [Figma Help: Add guidelines files to a design library](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library)
- [Figma blog: How to put your design system to work with the Figma agent (2026-10-23)](https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent/)
- [tutkit: Figma agent memory, comments, model selection](https://www.tutkit.com/en/news/1447-figma-agent-memory-comments-model-selection)
