#!/usr/bin/env python3
"""
js/data.js 를 읽어 파이썬 쪽에서 쓰기 좋은 형태로 돌려줍니다.

빌드 스크립트 세 개(build-pages, build-articles, build-seo)와 nav.py 가 같이 씁니다.
data.js 는 사람이 손으로 고치는 파일이라 JSON 이 아니라서, 필요한 값만 정규식으로 꺼냅니다.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / "js" / "data.js").read_text(encoding="utf-8")

# 카테고리 id -> 정적 페이지 주소 슬러그
CAT_SLUG = {
    "uiux": "ui-ux", "graphic": "graphic", "color": "color", "typo": "font",
    "asset": "assets", "mockup": "mockups", "dev": "dev", "tool": "tools", "freelance": "freelance",
    "job": "jobs", "ai": "ai", "community": "community", "creator": "creators",
}


def block(name, src=SRC):
    i = src.index(f"const {name} = [")
    return src[i:src.index("\n];", i)]


def fields(chunk, keys):
    out = []
    for m in re.finditer(r"\{[^{}]*\}", chunk):
        row, item = m.group(0), {}
        for k in keys:
            # 값이 작은따옴표 또는 큰따옴표로 감싸인 두 경우를 모두 처리
            v = (re.search(rf"\b{k}: '((?:[^'\\]|\\.)*)'", row)
                 or re.search(rf'\b{k}: "((?:[^"\\]|\\.)*)"', row))
            if v:
                item[k] = v.group(1).replace("\\'", "'").replace('\\"', '"')
        if item.get(keys[0]):
            out.append(item)
    return out


def ai_subs():
    """AI 카테고리 소분류의 표시 순서"""
    m = re.search(r"const AI_SUBS = \[(.*?)\]", SRC, re.S)
    return re.findall(r"'([^']+)'", m.group(1)) if m else []


cats = fields(block("CATEGORIES"), ["id", "label", "desc"])
sites = fields(block("SITES"), ["name", "url", "desc", "cat", "sub"])
styles = fields(block("STYLES"), ["name", "en", "era", "desc", "traits", "people", "img", "imgTitle"])
trends = fields(block("TRENDS"), ["name", "area", "desc", "img", "imgTitle", "link", "kind"])
# 2026년에 실었던 목록 (2026 트렌드 화면). 2027 목록과 따로 둡니다
trends_2026 = fields(block("TRENDS_2026"), ["name", "area", "desc", "img", "imgTitle", "link", "kind"])
terms = fields(block("GLOSSARY"), ["term", "en", "group", "desc"])
gloss_groups = fields(block("GLOSSARY_GROUPS"), ["id", "label"])


# ---------- 영문판 (js/data.en.js) ----------
EN_SRC = (ROOT / "js" / "data.en.js").read_text(encoding="utf-8")


def en_block(name):
    """const NAME = { "키": [...], ... }; 를 dict 로. 한 줄에 한 항목이라는 형식에 기댑니다."""
    i = EN_SRC.index(f"const {name} = {{")
    body = EN_SRC[EN_SRC.index("\n", i) + 1:EN_SRC.index("\n};", i)]
    rows = [ln.strip().rstrip(",") for ln in body.splitlines() if ln.strip().startswith('"')]
    return json.loads("{" + ",".join(rows) + "}")


# 카테고리 id -> 영문 이름 / 영문 설명
cat_en = dict(re.findall(r'^\s+(\w+):\s+\{ label: "([^"]+)"', EN_SRC, re.M))
cat_desc_en = dict(re.findall(r'^\s+(\w+):\s+\{ label: "[^"]+", desc: "([^"]+)"', EN_SRC, re.M))


def counts():
    out = {}
    for s in sites:
        out[s.get("cat", "")] = out.get(s.get("cat", ""), 0) + 1
    return out
