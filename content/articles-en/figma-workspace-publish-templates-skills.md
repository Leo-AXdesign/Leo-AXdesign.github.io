---
slug: figma-workspace-publish-templates-skills
title: For teams that copy crit prompts out of Slack: Figma adds workspace scope for publishing templates and skills
desc: On November 30 Figma let Enterprise teams publish FigJam, Slides and Make templates and agent skills to a workspace. We compare it with team and organization publishing and list the setup steps and limits from Figma's help pages.
tag: AI Design
---

If you have ever scrolled back through a Slack channel before a design crit to find the prompt you used last time and copy it again, this entry is for you. Prompts for Figma's agent multiply quickly: one for crit summaries, one for specs, one for accessibility checks. A release note dated November 30 widens how far you can share them.

The entry is titled "Publish templates and skills to a workspace." FigJam, Figma Slides and Figma Make templates, plus skills, can now go to a workspace. The note says it is "rolling out to Enterprise plans today." It sits alongside the existing organization and team options and, in Figma's words, gives more control over how internal resources are distributed across a business unit or department.

※ We opened the release note and three help articles linked from it (FigJam templates, Make templates, custom skills). We did not open the Slides template article or any page defining a workspace, and we did not publish anything from an Enterprise account.

![Figma release notes (source: https://www.figma.com/release-notes/, captured 2026-12-02)](https://designrefs.com/articles/img/figma-workspace-publish-templates-skills-shot1.webp)
## What the release note says

| Item | Detail |
|---|---|
| Date | November 30, 2026 |
| Covers | FigJam, Slides and Make templates; skills |
| New scope | Workspace |
| Existing scopes | Team, organization |
| Plan | Enterprise (rolling out today) |
| Credits | Not mentioned |
| Who can publish | Roles not mentioned |

※ Source: [Figma Release Notes, 2026-11-30](https://www.figma.com/release-notes/) (checked 2026-12-02)

The note does not say which roles can publish. The help pages below fill in part of that, but we found nothing on whether workspace publishing needs a separate permission.

## A skill is a memo for the agent

The help article describes skills as a way to package a repeatable workflow into a reusable set of instructions for an AI agent. They are Markdown files that follow the Agent Skills specification, the same format used for skills in Claude Code.

There are three ways to make one:

- Ask the agent to write it from a description, a conversation or an existing file
- Upload a Markdown file at Skills > Add skill
- Write it by hand at Skills > Add skill > Start from scratch with a name, description and instructions; the name becomes the slash command

You call a skill manually with a slash command in the prompt box. The help article's example is `/design-crit`. The agent does not pick skills on its own, which Figma says ensures the skill is used at that step of the conversation. You can mention connectors in the same prompt.

The article is candid about consistency. Results "should very often be consistent," but the underlying models are non-deterministic, so they can vary.

| Limit | What the help page says |
|---|---|
| File shape | One .md file; scripts/, references/ and assets/ folders are not supported |
| Several skills | If a prompt names more than one, only the first one used is invoked |
| Make | Standalone skill files only; after switching models mid-session, the next first prompt cannot invoke a skill |
| Delete vs. disable | Deleting a published skill removes it for everyone; disabling affects only your account |

※ Source: [Figma Help Center: Create and manage custom skills in Figma](https://help.figma.com/hc/en-us/articles/40283639496599-Create-and-manage-custom-skills-in-Figma) (checked 2026-12-02)

Creating a skill needs edit access to the file, and once made it is available across all files. The listed plans are Starter, Professional, Education (not K-12), Organization, Government and Enterprise, but the agent is not available on Government plans, so skills cannot be used there. So the November 30 change is not the skills feature itself. It is the wider distribution scope on Enterprise.

## What three scopes change

The skills help page already mentions publishing internally to a team, a workspace or an organization. The release note says workspace publishing is rolling out on November 30. We could not tell which page was updated first, and this article treats the dated release note as the reference.

The FigJam template page lists the scopes like this:

- Organization: visible across the organization
- Workspace: visible within a workspace (Enterprise)
- Team: visible to members of the current team

The middle scope matters in large companies with several departments. A product design team's crit template is of no use to marketing, but if every team builds its own, one template becomes six. With a workspace scope, a department shares one version without touching the others.

## Publishing steps and numbers

For Make templates, the help page lists these conditions:

- Plans: Professional, Education (not K-12), Organization, Government, Enterprise
- Permissions: a Full seat and edit access to the file
- Scope: Organization and Enterprise plans choose the team or workspace where the file lives, or the whole organization; the page does not describe scope options for other plans

Publishing takes six steps: Share > Publish template, name and description (plus scope), thumbnail (a file snapshot is used if you skip it), then a guidelines page, then Publish. What you write there is reflected in a `guidelines.md` file, so the template doubles as instructions for people and for the agent.

Editing a published template updates it at once, but copies people already made are unaffected. Unpublishing removes it from the Resources section and from suggestions when creating Make files; existing copies stay.

For FigJam, publishing works on any paid plan, and Professional plans can publish up to five templates per team. Members with "can edit" access can publish. On Organization and Enterprise plans, admins can switch off the Template publishing toggle in admin settings.

※ Sources: [Figma Help Center: Publish Make templates](https://help.figma.com/hc/en-us/articles/34716344138519), [Figma Help Center: Publish FigJam templates](https://help.figma.com/hc/en-us/articles/13590681087127) (checked 2026-12-02)

## What to turn into a skill first

If you are not on Enterprise, the same question applies at team scope: which prompts deserve a skill. A reasonable start is any prompt you have pasted three or more times in the past month. After [the agent came to FigJam and Slides](https://designrefs.com/articles/figma-agent-figjam-slides-ga-board-to-deck/), candidates include:

- A meeting summary prompt that splits a discussion into decisions, next steps, open questions and board comments
- A crit-prep prompt that reads past feedback and the agreed direction first
- A request that splits a script into slides, one message per slide

Save each as a single Markdown file with a name like `/design-crit`. These three come from uses described in Figma's own posts; we have not seen them tested as skills. Given the consistency caveat, run each on the same meeting notes two or three times before widening the scope.

Start with a narrow scope, then move to workspace or organization once the edits stop. Because deleting a published skill removes it for everyone, name and describe it clearly from the start.

## What is still unclear

- Credits: the release note says nothing, so we cannot tell whether calling a skill uses credits
- Who can publish to a workspace: not stated
- Other plans: nothing on whether this scope will open beyond Enterprise
- Help page timing: the skills page already mentions workspaces while the release note says rolling out today; we could not resolve the gap

※ Sources

- [Figma Release Notes: Publish templates and skills to a workspace (2026-11-30)](https://www.figma.com/release-notes/)
- [Figma Help Center: Create and manage custom skills in Figma](https://help.figma.com/hc/en-us/articles/40283639496599-Create-and-manage-custom-skills-in-Figma)
- [Figma Help Center: Publish Make templates](https://help.figma.com/hc/en-us/articles/34716344138519)
- [Figma Help Center: Publish FigJam templates](https://help.figma.com/hc/en-us/articles/13590681087127)
