#!/usr/bin/env python3
"""Writes index.html and README.md from lectures.json. Run it from anywhere: python3 tools/build.py

A lecture gets a card under "The lectures" once it has a "title" (and images/video_NN_thumbnail.png),
and a cheat sheet once it has a "file" (<file>_cheat_sheet.pdf at the top level and images/video_NN_cheat_sheet.png).
Put the YouTube id into "youtube" when a video is online: every "Coming soon" for it turns into a link.
"""
import json
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "tools/lectures.json").read_text())
L, PARTS, PLAYLIST = DATA["lectures"], DATA["parts"], DATA["playlist"]
SITE = "https://tonylowgroup.github.io/Quantum-Computing-Theory/"
CHANNEL = "https://www.youtube.com/@professornano"
CSS_VERSION = 1

cards = [x for x in L if x.get("title")]
sheets = [x for x in L if x.get("file")]
online = [x for x in L if x.get("youtube")]

for x in cards:
    assert (ROOT / f"images/video_{x['n']:02d}_thumbnail.png").exists(), x["n"]
for x in sheets:
    assert (ROOT / f"{x['file']}_cheat_sheet.pdf").exists(), x["n"]
    assert (ROOT / f"images/video_{x['n']:02d}_cheat_sheet.png").exists(), x["n"]

first_n = lambda xs: "All 30" if len(xs) == 30 else f"The first {len(xs)}"
watch = lambda x: f"https://www.youtube.com/watch?v={x['youtube']}"
lazy = lambda x: ' loading="lazy"' if x["n"] > 3 else ""
e = lambda s: escape(s, quote=True)


def card(x):
    inner = (f'<img src="images/video_{x["n"]:02d}_thumbnail.png" width="1280" height="720"{lazy(x)} alt="{e(x["thumb"])}">\n'
             f'          <h3>{e(x["title"])}</h3>\n'
             f'          <span>{"Watch on YouTube" if x["youtube"] else "Coming soon to YouTube"}</span>')
    top = (f'<a class="watch" href="{watch(x)}">\n          {inner}\n        </a>' if x["youtube"]
           else f'<div class="watch soon">\n          {inner}\n        </div>')
    return f'      <article>\n        {top}\n        <p>{e(x["blurb"])}</p>\n      </article>'


def sheet(x):
    pdf = f'{x["file"]}_cheat_sheet.pdf'
    return (f'      <article>\n'
            f'        <a class="paper" href="{pdf}"><img src="images/video_{x["n"]:02d}_cheat_sheet.png" width="1638" height="1158" loading="lazy" alt="Cheat sheet for lecture {x["n"]}, {e(x["name"])}"></a>\n'
            f'        <h3>{x["n"]}. {e(x["name"])}</h3>\n'
            f'        <a class="btn dark" href="{pdf}">Open cheat sheet {x["n"]} (PDF)</a>\n'
            f'      </article>')


def links(x):
    out = []
    if x.get("youtube"):
        out.append(f'<a href="{watch(x)}">Watch the video</a>')
    else:
        out.append(f'<span>{"Video coming soon" if x.get("title") else "In the making"}</span>')
    if x.get("file"):
        out.append(f'<a href="{x["file"]}_cheat_sheet.pdf">Cheat sheet (PDF)</a>')
    return " ".join(out)


def row(x):
    return (f'        <li id="lecture-{x["n"]}">\n'
            f'          <b class="num">{x["n"]}</b>\n'
            f'          <div><h4>{e(x["name"])}</h4>\n'
            f'            <p>{e(x["idea"])}</p>\n'
            f'            <p class="links">{links(x)}</p></div>\n'
            f'          <figure><div class="tex" data-tex="{e(x["tex"])}"></div><figcaption>{e(x["caption"])}</figcaption></figure>\n'
            f'        </li>')


def part(p):
    k, name, question, a, b = p
    rows = "\n".join(row(x) for x in L if a <= x["n"] <= b)
    return (f'    <section class="part" id="part-{k.lower()}">\n'
            f'      <header><h3>{k}. {e(name)}</h3><p>{e(question)}</p></header>\n'
            f'      <ol start="{a}">\n{rows}\n      </ol>\n    </section>')


first = next((x for x in L if x.get("youtube")), None)
go = (f'<a class="btn" href="{watch(first)}">Watch lecture {first["n"]}</a><a class="btn line" href="#lectures">See all 30 lectures</a>' if first
      else '<a class="btn" href="#lectures">See all 30 lectures</a>')
if len(online) == 30:
    lectures_intro = "All 30 are on YouTube. Pick one below."
elif online:
    lectures_intro = "New lectures are added as they are finished. Pick one below."
else:
    lectures_intro = f"{first_n(cards)} are coming to YouTube soon. Each one opens with a puzzle."
if PLAYLIST:
    lectures_intro += f' You can also open the <a href="{PLAYLIST}">full course playlist</a>.'
ask = ("Post your question in the comments under the video, and Pico will answer you there." if online
       else "Once a lecture is on YouTube, post your question in the comments under the video, and Pico will answer you there.")

growing = "" if len(cards) == 30 else "New lectures are added as they are finished, and titles may still change a little."

fill = {
    "SITE": SITE, "CHANNEL": CHANNEL, "V": str(CSS_VERSION), "GO": go, "ASK": ask, "LECTURES_INTRO": lectures_intro, "GROWING": growing and " " + growing,
    "SHEETS_INTRO": "There is one for every lecture." if len(sheets) == 30 else f"The first {len(sheets)} are here. The others follow with their lectures.",
    "CARDS": "\n".join(map(card, cards)), "SHEETS": "\n".join(map(sheet, sheets)),
    "JUMP": "".join(f'<a href="#part-{p[0].lower()}">{e(p[1])}</a>' for p in PARTS),
    "PARTS": "\n".join(map(part, PARTS)),
}
page = (ROOT / "tools/page.html").read_text()
page = re.sub(r"\{\{(\w+)\}\}", lambda m: fill[m[1]], page)
(ROOT / "index.html").write_text(page)

# README.md, the second front page
plain = lambda s: s.replace("|", "\\|")
md = [(ROOT / "tools/readme_top.md").read_text().replace("{{ASK}}", ask).rstrip(), ""]
md += ["## The lectures", ""]
for x in cards:
    img = f'images/video_{x["n"]:02d}_thumbnail.png'
    if x["youtube"]:
        md += [f'[![{x["thumb"]}]({img})]({watch(x)})', "", f'**[{x["n"]}. {x["title"]}]({watch(x)})** {x["blurb"]}', ""]
    else:
        md += [f'<img src="{img}" width="480" alt="{e(x["thumb"])}">', "", f'**{x["n"]}. {x["title"]}.** *Coming soon to YouTube.* {x["blurb"]}'.replace("?.**", "?**"), ""]
md += ["## Cheat sheets", "", "One page for each lecture, with the key equations, the main takeaways and numbers worth remembering.", "",
       "| # | Lecture | Cheat sheet |", "| --- | --- | --- |"]
md += [f'| {x["n"]} | {plain(x["name"])} | [PDF]({x["file"]}_cheat_sheet.pdf) |' for x in sheets]
md += ["", "## All 30 lectures", "", "| Part | Lectures | The question it answers |", "| --- | --- | --- |"]
md += [f"| {k}. {name} | {a}–{b} | {q} |" for k, name, q, a, b in PARTS]
for k, name, q, a, b in PARTS:
    md += ["", f"### {k}. {name}", "", "| # | Lecture | Key idea | Headline equation |", "| --- | --- | --- | --- |"]
    for x in L:
        if a <= x["n"] <= b:
            more = [f"[Video]({watch(x)})"] if x.get("youtube") else ["Video coming soon" if x.get("title") else "In the making"]
            if x.get("file"):
                more.append(f'[Cheat sheet (PDF)]({x["file"]}_cheat_sheet.pdf)')
            md.append(f'| {x["n"]} | **{plain(x["name"])}** <br> {" · ".join(more)} | {plain(x["idea"])} | {plain(x["caption"])} |')
md += (["", growing] if growing else []) + ["",
       "## About this repository", "",
       "`index.html` and this file are written by `tools/build.py` from `tools/lectures.json`. "
       "Change the course there, then run `python3 tools/build.py`."]
(ROOT / "README.md").write_text("\n".join(md) + "\n")
print(f"{len(cards)} cards, {len(sheets)} cheat sheets, {len(online)} online, index.html {len(page):,} characters")
