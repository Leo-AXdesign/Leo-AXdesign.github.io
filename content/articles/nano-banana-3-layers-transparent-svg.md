---
slug: nano-banana-3-layers-transparent-svg
title: 이미지 한 장이 배경·사물·글자 세 층으로 나뉜다, 나노 바나나 3
desc: 12월 8일 구글이 나노 바나나 3을 내놓았다. 평평한 이미지를 층으로 나누고, 사물 하나만 고치고, 투명 배경과 SVG를 받는다는 기능을 구글 글과 보도에서 어디까지 확인할 수 있는지, 가격은 왜 못 적었는지 정리했다.
date: 2026-12-16
order: 1
tag: AI 디자인
related: ai, tools, graphic
---

이미지 한 장이 배경, 사물, 글자 세 층으로 나뉜다. 12월 8일 구글이 내놓은 나노 바나나 3의 설명 가운데 디자이너에게 가장 먼저 닿는 문장이다. 지금까지 이미지 AI가 만든 결과는 납작한 한 장이었고, 글자 하나가 마음에 안 들면 처음부터 다시 뽑거나 포토샵에서 지우고 다시 써야 했다. 이번 모델은 그 자리를 건드린다.

구글은 같은 날 블로그에 새 모델과 함께 Gemini 앱의 이미지 화면을 새로 열었다고 적었다. 주소는 gemini.google.com/images다. 아래는 구글 블로그 두 편과 테크크런치, 9to5Google 보도를 열어 확인한 내용이다.

※ 구글 공식 글 두 편과 보도 두 편을 읽었다. API 문서와 요금 페이지는 찾지 못했고, 직접 써 보지도 못했다. 층이 실제로 얼마나 깔끔하게 나뉘는지는 이 글에서 판단하지 않는다.

![나노 바나나 3 모델 소개 (출처: https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/, 캡처일 2026-12-09)](https://designrefs.com/articles/img/nano-banana-3-layers-transparent-svg-shot1.webp)
## 구글이 적은 편집 기능 넷

| 기능 | 구글 글의 설명 |
|---|---|
| 층 분리 | 평평한 이미지를 배경, 사물, 글자 층으로 나누고 가려진 부분을 채워 층마다 따로 고칠 수 있게 한다 |
| 사물 선택 | 탭, 낙서, 프롬프트로 사물 하나를 고르고 나머지 장면은 그대로 둔다 |
| 색·글꼴 | 16진수 색 코드로 사물 색을 바꾸고, 글꼴 이름을 적어 글자 스타일을 바꾼다 |
| 투명 배경 | 스티커, 아이콘, 에셋을 투명 배경으로 만들거나 기존 이미지에서 피사체를 뽑는다 |

※ 출처: [Google, Nano Banana 3 모델 소개](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) (2026-12-09 확인)

표에서 눈에 띄는 것은 색 코드와 글꼴 이름이다. 버튼 색을 `#1F6FEB`로, 제목 글꼴을 이름으로 지정해 바꾼다는 설명은 디자인 시스템 안에서 쓰는 말과 같은 결이다. 다만 구글 글은 투명 배경 파일 형식으로 PNG를 따로 적지 않았다. 테크크런치 기사는 투명 배경과 함께 '피사체를 아이콘과 스티커로 분리'한다고 전한다.

## SVG는 어디서 받나

구글 모델 소개에는 'API나 구글 플로에서 SVG 출력을 요청하라'는 문장이 있다. 층 구조를 가진 벡터 파일로 글자를 살아 있는 텍스트로 받고, 장면에 맞춘 효과도 붙는다는 설명이다. 9to5Google도 SVG는 API나 플로에서 요청한다고 적었다. 반면 테크크런치는 SVG 내보내기를 더 넓게 서술한다. Gemini 앱에서도 되는지는 구글 글에서 확인하지 못했다.

지난 10월 [나노 바나나 2.1 요금표](https://designrefs.com/articles/nano-banana-2-1-designers/)를 열어 봤을 때는 4K 가격이 반값이 아니었다. 이번에는 같은 일을 할 수 없었다. 구글 모델 소개는 요금을 숫자로 적지 않았고 유료 API 계층과 구독만 언급한다. 검색에서 나온 가격 숫자는 공식 페이지로 확인하지 못해 쓰지 않는다.

## 어디에서 쓰나

| 이용 경로 | 조건 |
|---|---|
| Gemini 앱, 구글 검색, Gemini 노트북 | 18세 이상 이용자 |
| 구글 Pics, 문서, 슬라이드, 드라이브 | AI Pro, Ultra, 교육용 AI Pro, 일부 Workspace 비즈니스·엔터프라이즈 |
| 구글 플로 | AI Pro와 Ultra에 추가 도구 |
| Gemini API, AI Studio | 유료 API 계층 |
| 서드파티 | 어도비, 피그마(Weave), 컴피, 언리얼 엔진이 구글 글에 이름이 올라 있다 |

※ 출처: Google 모델 소개, [Google, Gemini 앱 이미지 화면 공지](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/), [9to5Google](https://9to5google.com/2026/12/08/nano-banana-3-launch/) (2026-12-09 확인)

피그마가 들어 있는 점은 따로 볼 만하다. 피그마 안에서 이 모델을 부를 때 크레딧이 어디서 나가는지는 [Weave 모델 글](https://designrefs.com/articles/figma-mcp-weave-models-credits/)에서 다룬 구조를 먼저 봐야 한다. 나노 바나나 3이 그 목록에 어떤 조건으로 들어가는지는 이번 자료에서 확인하지 못했다.

## 앱에서 쓰는 사람에게 달라지는 것

Gemini 앱 공지는 층보다 이미지 화면에 무게를 둔다.

- 갤러리에서 템플릿이나 스타일을 골라 적용한다
- 한 번에 네 장, AI Pro와 Ultra는 열 장까지 만든다
- 참고 이미지를 올리거나 색과 글꼴을 저장해 나만의 스타일을 만든다. 이름 앞에 @를 붙여 부르고 다른 사람과 공유할 수 있다
- 모든 결과물에 눈에 보이지 않는 SynthID 워터마크와 C2PA 콘텐츠 자격 증명이 붙는다

스타일을 @이름으로 부른다는 점은 브랜드 색과 글꼴을 매번 프롬프트에 적던 일을 줄인다. 클라이언트에게 AI 결과물을 넘길 때 C2PA 정보가 남는다는 점도 알아 둘 만하다. 이미지를 내보내거나 다른 도구로 옮길 때 이 정보가 유지되는지는 확인하지 못했다.

## 서로 다른 설명 둘

자료끼리 어긋나는 부분이 있다.

- 업스케일: 구글 모델 소개는 기본 1K·2K에 4K와 8K 업스케일 옵션이라고 쓰고, 9to5Google은 8K까지라고만 쓴다
- 층: 모델 소개와 보도에는 있지만 Gemini 앱 공지에는 층이라는 말이 없다. 앱 화면에서 층 분리가 되는지는 알 수 없다
- 상태: 한 매체는 일부 사용자에게 순차 제공이라고 적었고, 구글 글과 다른 매체는 정식 출시로 다룬다

이 글은 구글 글을 기준으로 삼았다. 층 분리 같은 핵심 기능이 앱에서 되는지는 직접 열어 확인하는 수밖에 없다.

## 열어 보면 좋을 시험 세 가지

공식 글에 예시 프롬프트는 없다. 아래는 위 기능 설명을 시안 작업에 옮긴 시험안이다.

1. 글자가 들어간 배너 한 장을 층으로 나누어 달라고 하고, 글자 층이 살아 있는 텍스트로 오는지 확인한다
2. 사물 하나를 골라 색 코드로만 바꾸고, 그림자와 나머지 장면이 그대로인지 본다
3. 아이콘 세트를 투명 배경으로 받아 흰 배경과 어두운 배경에 얹어 가장자리를 본다

세 번째가 특히 중요하다. 투명 배경은 가장자리 처리가 어색하면 바로 티가 난다. 구글 글은 이 부분에 대한 품질 수치를 주지 않았다.

## 아직 비어 있는 칸

- 가격: 공식 요금 숫자를 찾지 못했다
- 일일 한도: 구독별 한도는 구글 글에도 보도에도 없다
- 층 개수와 파일 형식: 층을 어떤 파일로 내려받는지 적혀 있지 않다
- 한국 제공 여부: 지역별 제공은 언급이 없다

※ 출처

- [Google: Introducing Nano Banana 3 and a fresh new image experience in Gemini (2026-12-08)](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)
- [Google: Nano Banana 3 모델 소개](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- [TechCrunch (2026-12-08)](https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/)
- [9to5Google (2026-12-08)](https://9to5google.com/2026/12/08/nano-banana-3-launch/)
