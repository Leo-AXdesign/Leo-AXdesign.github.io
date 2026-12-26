---
slug: figma-plugin-chatgpt-live-canvas-spec-slides
title: 로그인 화면 3안을 ChatGPT 대화창에서 받는다, 피그마 캔버스가 채팅 안으로 들어왔다
desc: 12월 15일 피그마 플러그인이 ChatGPT에서 라이브 캔버스를 열어 시안 탐색, 스펙 작성, 피그잼 보드의 슬라이드 전환까지 맡는다. 공식 블로그와 OpenAI 소개 페이지로 되는 일, 예시 프롬프트, 관리자 설정을 따라가 본다.
date: 2026-12-26
order: 1
tag: AI 디자인
related: ai, tools, ui-ux
---

"로그인 화면 3안만 뽑아 줘." ChatGPT에 이렇게 치고 나서, 마음에 드는 안을 보려고 피그마 창을 따로 여는 일이 있었다. 12월 15일부터는 그 왕복이 줄어든다. 피그마 플러그인이 ChatGPT 대화창 안에서 살아 있는 캔버스를 열어 주기 때문이다.

이 글은 피그마 공식 블로그(12월 15일), OpenAI의 피그마 플러그인 소개 페이지, 피그마 릴리스 노트를 바탕으로 했다. 직접 연결해 써 보지는 못했다. 결과물이 얼마나 쓸 만한지는 판단하지 않고, 공식 자료에 적힌 것만 옮긴다.

![피그마 블로그: Explore, design, and build with the Figma plugin in ChatGPT (출처: https://www.figma.com/blog/figma-plugin-in-chatgpt/, 캡처일 2026-12-25)](https://designrefs.com/articles/img/figma-plugin-chatgpt-live-canvas-spec-slides-shot1.webp)
## 채팅에서 말하고, 캔버스에서 고친다

블로그 글(Oscar Watson-Smith, Nile Phillips)은 "플러그인이 라이브 캔버스를 ChatGPT로 가져온다"는 문장으로 시작한다. 피그마 파일을 열어 놓고 ChatGPT에게 아이디어를 탐색하거나 디자인을 고쳐 달라고 할 수 있고, 캔버스에서 요소 하나를 골라 "이거"라고 가리킬 수도 있다. 피그마 안에서 직접 손으로 고치는 것도 된다.

여기에 팀원이 같은 캔버스에 들어와 ChatGPT 안에서 편집하고 댓글을 달고 검토하는 기능이 붙는다. 피그마 에이전트는 댓글을 정리하고 피드백을 요약하고 결정을 기록하는 쪽을 맡는다.

12월 15일 릴리스 노트의 제목은 "FigJam, Specs, Slides, now in ChatGPT"다. 브레인스토밍은 피그잼에서, 요구사항 정리는 Specs에서, 계획 공유는 Slides에서 하는 흐름이 ChatGPT 안으로 들어왔다는 얘기다.

## 공식 페이지에 적힌 요청 네 가지

OpenAI 소개 페이지에는 예시 프롬프트가 실려 있다. 그대로 옮기면 이렇다.

| 하려는 일 | 페이지에 적힌 프롬프트 |
|---|---|
| 브리프를 화면으로 | Turn our latest product brief in Google Drive into a landing page design with desktop and mobile layouts. |
| 시안 여러 안 | Create 3 options for a login page. |
| 글을 스토리보드로 | Convert this user journey text into a storyboard layout with frames for key moments and annotations. |
| 업무 흐름도 | Create a FigJam flow diagram for our procurement process from request to approval to payment including decision points. |

※ 출처: [OpenAI: Figma plugin](https://openai.com/business/plugins/figma/) (2026-12-25 확인)

첫 줄의 구글 드라이브 브리프는 11월 9일 글에서 다룬 [피그마 에이전트의 구글 드라이브 연결](https://designrefs.com/articles/figma-agent-google-drive-connector/)과 같은 결이다. 브리프가 드라이브에 있고 시안은 피그마에 있는 팀이라면 어느 쪽 대화창에서 시작하든 같은 재료를 쓰게 된다.

소개 페이지는 플러그인에 들어 있는 스킬 19개도 나열한다. figma-design-to-code, figma-generate-design, figma-generate-diagram, figma-code-connect, figma-add-prototyping 등이 이름으로 나온다.

## 시안 세 개에서 스펙 한 장까지

블로그가 보여 주는 첫 장면은 시안 탐색이다. 디자이너가 방향을 몇 가지 잡아 캔버스에 변형을 만들고, 팀 피드백을 모은다. 그다음 피그마 에이전트가 피드백을 정리하고, ChatGPT가 고른 디자인과 댓글로 구현용 스펙을 만든다.

스펙에는 요구사항, 디자인 결정, 남은 질문이 들어간다. 예시 프롬프트는 목표, 인터페이스 세부, 구현 때 고려할 것, 열린 질문을 쓰라고 하면서 확정된 결정과 아직 검토 중인 아이디어를 나눠 달라고 한다. 이 "나눠 달라"가 쓸모가 크다. 개발자가 읽을 때 "이건 정해진 것, 이건 아직 말만 나온 것"이 섞여 있으면 구현이 엉뚱한 쪽으로 가기 쉽다.

완성한 디자인과 스펙 링크는 ChatGPT의 코드베이스 작업에 공유해 기능을 구현하게 할 수 있다고 블로그는 적는다. 스펙이라는 마크다운 한 장이 설명서 역할을 하는 구조는 10월 16일 글에서 본 [피그마 Specs](https://designrefs.com/articles/figma-specs-markdown-context/)와 같다. 12월 17일 릴리스 노트에는 Specs에 텍스트 밑줄과 하이라이트, @멘션, 영상 삽입, 코드 레이어, 피그마 파일 링크, Cmd+F 검색, PDF 내보내기가 더해졌다고 나온다.

## 스티커 보드에서 발표 초안으로

두 번째 장면은 회의 뒤다. 팀이 피그잼 보드에 스티커를 붙여 브레인스토밍하고, 에이전트가 피드백을 주제별로 묶어 발표 흐름을 잡는다. 그다음 ChatGPT가 보드에서 피그마 슬라이드 덱을 만든다. 예시 프롬프트는 디자인 방향, 피드백, 열린 질문을 요약한 짧은 발표를 요청한다.

11월 26일 글에서 다룬 [피그잼에서 슬라이드로 가는 에이전트](https://designrefs.com/articles/figma-agent-figjam-slides-ga-board-to-deck/)가 피그마 안에서 하던 일을 채팅 쪽에서도 부를 수 있게 된 셈이다.

## 안 보이면 관리자 쪽을 먼저 본다

OpenAI 페이지의 문장 하나가 현실적이다. 접근은 플러그인, 요금제, 워크스페이스 설정에 따라 달라지고, "일부 연결은 관리자의 설정이나 승인이 필요하다"고 한다. 막혀 있으면 워크스페이스 관리자에게 문의하라는 안내다.

설치 순서는 세 단계다.

1. 플러그인 디렉터리에서 피그마 플러그인을 찾는다
2. 설치하고 권한을 검토하며 필요한 앱을 연결한다
3. ChatGPT나 Codex에서 새 채팅을 열고 원하는 결과를 설명하면서 플러그인을 쓰라고 말한다

팀 단위로는 12월 17일 릴리스 노트가 더 구체적이다. 피그마 Enterprise·Organization 요금제에서 SAML SSO를 쓰는 관리자는 팀 전체를 위해 플러그인을 한 번만 설정할 수 있고, 이 기능은 대상이 되는 ChatGPT Business·Enterprise 요금제에서 베타다. 팀원이 따로 로그인하지 않고 기존 피그마 권한으로 쓰게 하는 용도다.

## 오늘 열어 볼 순서

1. 소개 페이지의 로그인 화면 프롬프트를 지금 하는 프로젝트 이름에 맞춰 바꿔, 시안 3안이 캔버스에 어떻게 놓이는지만 본다
2. 마음에 드는 안 하나를 선택한 채 "이 안 기준으로 스펙을 써 줘. 확정된 것과 아직 논의 중인 것을 나눠서"라고 시킨다
3. 나온 스펙에서 "열린 질문" 칸만 먼저 읽는다. 팀이 정하지 못한 것이 거기 모인다

※ 출처

- [Figma 블로그: Explore, design, and build with the Figma plugin in ChatGPT (2026-12-15)](https://www.figma.com/blog/figma-plugin-in-chatgpt/)
- [OpenAI: Figma plugin](https://openai.com/business/plugins/figma/)
- [Figma 릴리스 노트 (2026-12-15, 12-17)](https://www.figma.com/release-notes/)
