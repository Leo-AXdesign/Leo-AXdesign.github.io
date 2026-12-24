---
slug: figma-library-guidelines-edit-three-ways
title: 버튼 규칙 한 줄을 바꿔야 할 때, 피그마 라이브러리 가이드라인은 이제 세 군데서 고친다
desc: 12월 16일 피그마가 라이브러리에 붙인 가이드라인 파일을 편집기, 에이전트, MCP로 고치게 했다. 파일 형식과 용량 한도, 게시해야 반영되는 점, 아직 안 되는 것을 공식 문서로 따라가 본다.
date: 2026-12-24
order: 1
tag: AI 디자인
related: ai, tools, ui-ux
---

에이전트에게 "주문하기 버튼"을 맡기면 보조 버튼으로 그려 놓을 때가 있다. 디자인 시스템을 연결했는데도 이런 일이 생기면, 부품 이름을 고치기 전에 먼저 볼 곳이 있다. 라이브러리에 붙여 둔 가이드라인 파일이다.

12월 16일 피그마 릴리스 노트에 이 파일을 다루는 방법이 세 가지로 늘었다는 항목이 올라왔다. 편집기에서 직접 고치기, 피그마 에이전트에게 고쳐 달라고 하기, MCP로 한꺼번에 고치기다. MCP는 피그마와 다른 AI 도구를 잇는 연결 방식이다.

아래는 피그마 릴리스 노트와 도움말 문서, 10월 23일 피그마 블로그 글을 바탕으로 했다. 직접 써 보지는 못했고, 에이전트가 가이드라인을 얼마나 잘 따르는지는 이 글에서 판단하지 않는다.

## 가이드라인 파일이 뭔데 에이전트가 읽나

도움말 문서 설명대로 옮기면 이렇다. 가이드라인은 게시된 디자인 라이브러리에 붙는 마크다운, 텍스트, JSON 파일이다. 캔버스에 놓인 부품만으로는 알 수 없는 것, 예를 들어 이 라이브러리에서 굳어진 쓰임새와 하지 말아야 할 쓰임새를 적는다. 누가 이 라이브러리로 디자인을 만들어 달라고 하면 파일이 백그라운드로 자동으로 함께 전달된다.

블로그 글(Wayne Lin, 2026년 10월 23일)이 든 예가 오히려 쉽다. "Place order" 같은 결제 버튼에는 기본(primary) 버튼을, "Back"에는 보조(secondary) 버튼을 쓴다는 한 줄이다. 부품 이름만 보고는 어느 쪽이 주인공인지 알 수 없으니 글로 적어 두는 셈이다. 좋은 내용으로는 규칙, 예외, 자주 하는 실수, 비슷한 부품 중 고르는 기준이 꼽힌다.

## 세 가지 길을 한 표로

| 방법 | 어떻게 | 어울리는 때 |
|---|---|---|
| 편집기 | 가이드라인 파일을 텍스트 편집기로 열어 직접 수정. 저장은 자동이고 진행 표시가 뜬다 | 문장 하나, 예시 하나를 고칠 때 |
| 피그마 에이전트 | 파일 이름을 말하고 바꿀 내용을 설명. 결과는 게시 전에 확인 | 표현을 다듬거나 규칙을 덧붙일 때 |
| MCP | 파일을 추가·수정·삭제하고 여러 개를 한 번에 처리 | 여러 파일을 한꺼번에 고칠 때 |

※ 출처: [Figma 릴리스 노트 (2026-12-16)](https://www.figma.com/release-notes/), [Figma 도움말: Add guidelines files to a design library](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library) (2026-12-23 확인)

이름을 바꾸거나 파일을 교체하거나 지우는 일은 파일 옆 옵션 메뉴에서 한다. Rename, Replace, Delete 세 가지가 있고 변경은 자동 저장된다.

![피그마 릴리스 노트의 가이드라인 항목 (출처: https://www.figma.com/release-notes/, 캡처일 2026-12-23)](https://designrefs.com/articles/img/figma-library-guidelines-edit-three-ways-shot1.webp)

## 고쳐도 게시하기 전에는 아무 일도 없다

이번 항목에서 가장 중요한 한 문장은 이것이다. 가이드라인을 바꿨으면 라이브러리와 함께 게시해야 에이전트가 쓴다. 도움말은 추가, 수정, 교체, 이름 변경, 삭제 어느 쪽이든, 어느 방법으로 했든 똑같다고 적었다. 부품, 변수, 스타일과 같은 게시 흐름에 올라타는 것이다.

그래서 분명히 고쳤는데 에이전트가 옛날 규칙대로 그린다면, 먼저 라이브러리를 게시했는지부터 본다.

## 처음 올릴 때의 순서와 한도

처음 붙이는 사람을 위해 도움말의 순서를 그대로 옮긴다.

1. 라이브러리가 든 피그마 디자인 파일을 연다
2. Assets > Library > Guidelines로 들어가 Upload를 누르고 파일을 고른다
3. 라이브러리를 게시한다

파일 형식은 .md, .txt, .json이다. 권장은 초점이 분명한 파일 3~8개, 합쳐서 100KB 미만이고, 하드 한도는 라이브러리당 합계 200KB다. 100KB는 순수 텍스트 기준으로 규칙 메모에는 넉넉하다. 오히려 같은 말을 여러 파일에 되풀이하지 말라는 당부가 더 눈에 띈다. 이름 예시로는 overview.md, guidelines.md, components.md, examples.md, anti-patterns.md, best-practices.md가 나온다.

쓸 수 있는 플랜은 Professional, Education(K-12 제외), Organization, Enterprise이고, 라이브러리가 든 디자인 파일의 편집 권한이 있어야 한다.

## 아직 안 되는 것 세 가지

도움말에 적힌 한계가 꽤 구체적이다.

- **MCP로 만들 때 가이드라인을 맥락으로 쓰는 것**은 현재 지원되지 않는다. MCP로는 파일을 고칠 수 있을 뿐, 외부 AI 도구가 이 규칙을 읽어 가며 그려 주는 단계는 아니다
- **Figma Make**는 가이드라인을 각 Make 파일 안에서 따로 관리한다. 게시된 라이브러리 가이드라인은 Make 키트를 만들 때 쓰이지 않는다
- **크레딧**: 가이드라인이 붙은 라이브러리로 프롬프트를 보내면 모델, 작업 복잡도, 파일 크기에 따라 크레딧이 더 들 수 있다

10월 블로그 글에는 또 하나 있다. 가이드라인은 처음부터 새로 만드는 디자인에서 효과가 좋고, 이미 있는 디자인을 고칠 때는 일관성이 덜하다고 피그마가 직접 적었다. 개선 중이라고 한다.

## 규칙 메모, 스킬, 메모리는 자리가 다르다

12월 15일 에이전트 업데이트로 파일 단위 메모리가 생겼는데, [지난 글](https://designrefs.com/articles/figma-agent-december-memory-model-effort-queue/)에서 다뤘듯 메모리는 그 파일에만 적용된다. 그러면 규칙을 어디에 둘지 헷갈리기 쉬워서 자리를 나눠 본다.

| 규칙의 성격 | 둘 곳 |
|---|---|
| 이 라이브러리를 쓰는 모든 화면에 해당 (버튼 선택 기준, 금지 패턴) | 라이브러리 가이드라인 |
| 팀 전체가 반복하는 작업 순서 (시스템 점검 등) | 스킬 |
| 이 파일에서만 정한 결정 | 파일 메모리 |

※ 출처: [Figma 블로그 (2026-10-23)](https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent/), [피그마 에이전트 12월 업데이트 정리(tutkit)](https://www.tutkit.com/en/news/1447-figma-agent-memory-comments-model-selection)

표는 두 출처의 설명을 합쳐 이 글에서 정리한 것이다. 피그마가 이 기준으로 나누라고 쓴 것은 아니다.

## 오늘 열어 볼 순서

가이드라인 파일이 이미 있다면 아래 순서로 한 번 훑어볼 만하다.

1. 에이전트가 가장 자주 틀리는 부품 하나를 고른다. 그 부품의 "이럴 때는 이것" 한 줄이 파일에 있는지 본다
2. 없으면 편집기에서 한 줄만 더한다. 파일 전체를 다시 올릴 필요가 없다
3. 게시한 뒤 같은 요청을 한 번 더 보내 달라졌는지 비교한다

※ 출처

- [Figma 릴리스 노트](https://www.figma.com/release-notes/)
- [Figma 도움말: Add guidelines files to a design library](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library)
- [Figma 블로그: How to put your design system to work with the Figma agent (2026-10-23)](https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent/)
- [tutkit: Figma agent memory, comments, model selection](https://www.tutkit.com/en/news/1447-figma-agent-memory-comments-model-selection)
