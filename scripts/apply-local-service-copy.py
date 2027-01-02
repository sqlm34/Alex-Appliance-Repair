"""Apply hand-written, city-specific copy to city service pages.

The copy lives in scripts/local-service-copy/<city>-<service>.json. Each file
rewrites visible text inside the existing page template only: URLs, title,
meta description, H1, canonical, navigation and non-FAQ structured data stay
as they are. The FAQPage entry in the page's JSON-LD is rewritten so that it
matches the visible questions.

Sections handled here receive a data-local-copy attribute, so the script is
idempotent and can be run again after a copy edit:

    python scripts/apply-local-service-copy.py            # apply all files
    python scripts/apply-local-service-copy.py carmel-dryer fishers-dryer
    python scripts/apply-local-service-copy.py --check     # verify, no writes

Never put replacement-part numbers in the copy files. Every repair named in a
copy file must be a published repair story for that same city.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
COPY_DIR = os.path.join(ROOT, "scripts", "local-service-copy")
BASE = "https://alex-repair.com/"

# Section eyebrows used by the original template, mapped to copy keys.
EYEBROWS = {
    "approach": "Model-specific diagnosis",
    "symptoms": "Problems we diagnose",
    "process": "Clear repair process",
    "prepare": "Prepare for diagnosis",
    "related": "Related local services",
    "faq": "Frequently asked questions",
}
COVERAGE_EYEBROW = re.compile(r"(Hamilton|Hancock|Boone) County service area")


def esc(value):
    return html.escape(str(value), quote=True)


def find_section(page, key):
    """Return (start, end) of the <section> that holds a copy key."""
    marker = f'data-local-copy="{key}"'
    at = page.find(marker)
    if at < 0:
        if key == "coverage":
            m = COVERAGE_EYEBROW.search(page)
            at = m.start() if m else -1
        elif key in EYEBROWS:
            at = page.find(f'<p class="local-eyebrow">{EYEBROWS[key]}</p>')
    if at < 0:
        return None
    start = page.rfind("<section", 0, at)
    end = page.find("</section>", at) + len("</section>")
    return start, end


def open_tag(page, start, key):
    tag_end = page.find(">", start) + 1
    tag = page[start:tag_end]
    if "data-local-copy=" not in tag:
        tag = tag[:-1] + f' data-local-copy="{key}">'
    return tag


def paragraphs(items):
    return "\n".join(f"      <p>{p}</p>" for p in items)


def render_copy_block(copy, aside_title, aside_items, aside_extra=""):
    items = "\n".join(f"        <li>{esc(i)}</li>" for i in aside_items)
    return f"""
  <div class="local-shell local-coverage">
    <div class="local-copy">
      <p class="local-eyebrow">{esc(copy['eyebrow'])}</p>
      <h2>{esc(copy['heading'])}</h2>
{paragraphs(copy['paragraphs'])}
    </div>
    <aside class="local-coverage-aside">
      <h3>{esc(aside_title)}</h3>
      <ul>
{items}
      </ul>{aside_extra}
    </aside>
  </div>
"""


def replace_section_body(page, key, body):
    span = find_section(page, key)
    if span is None:
        raise ValueError(f"section not found: {key}")
    start, end = span
    tag = open_tag(page, start, key)
    return page[:start] + tag + body + "</section>" + page[end:]


def existing_list(section_html):
    aside = re.search(r'<aside class="local-coverage-aside">([\s\S]*?)</aside>', section_html)
    return [html.unescape(re.sub(r"<[^>]+>", "", li)).strip()
            for li in re.findall(r"<li>([\s\S]*?)</li>", aside.group(1))]


def aside_extra(section_html):
    aside = re.search(r'<aside class="local-coverage-aside">([\s\S]*?)</aside>', section_html).group(1)
    tail = aside.split("</ul>", 1)[1].strip()
    return f"\n      {tail}" if tail else ""


def card(story, city_label):
    url = f"{BASE}repair-cases/{story['slug']}.html"
    return f"""<article class="local-service-card">
      <a class="local-service-card-media" href="{url}"><img src="{BASE}{story['image']}" alt="{esc(html.unescape(story["alt"]))}" width="{story['width']}" height="{story['height']}" loading="lazy"></a>
      <div class="local-service-card-copy"><p class="local-eyebrow">{esc(city_label)}</p><h3><a href="{url}">{esc(story['title'])}</a></h3><p>{esc(story['text'])}</p><a class="local-text-link" href="{url}">{esc(story['link'])}</a></div>
    </article>"""


def render_proof(proof, city_label):
    cards = "\n".join(card(s, s.get("cityLabel", city_label)) for s in proof["stories"])
    return f"""<section class="local-section local-section--soft" data-content-recovery="repair-proof" data-local-copy="proof">
  <div class="local-shell">
    <header class="local-section-header"><p class="local-eyebrow">{esc(proof['eyebrow'])}</p><h2>{esc(proof['heading'])}</h2><p>{esc(proof['intro'])}</p></header>
    <div class="local-service-card-grid local-repair-proof-grid">{cards}</div>
  </div>
</section>"""


def apply(page, c):
    # Hero lead.
    page, n = re.subn(r'<p class="local-hero-lead">[\s\S]*?</p>',
                      f'<p class="local-hero-lead">{esc(c["lead"])}</p>', page, count=1)
    assert n == 1, "hero lead"

    # Diagnosis approach.
    a = c["approach"]
    page = replace_section_body(page, "approach", render_copy_block(a, a["asideTitle"], a["asideItems"]))

    # Local coverage keeps the existing neighbourhood list.
    s, e = find_section(page, "coverage")
    areas = existing_list(page[s:e])
    cv = c["coverage"]
    page = replace_section_body(page, "coverage", render_copy_block(cv, cv.get("asideTitle", "Areas commonly scheduled"), areas))

    # Symptoms keep the existing H2 (service + city keyword).
    s, e = find_section(page, "symptoms")
    h2 = re.search(r"<h2>([\s\S]*?)</h2>", page[s:e]).group(1)
    sy = c["symptoms"]
    cards = "\n".join(f'<div class="local-feature"><h3>{esc(t)}</h3><p>{esc(d)}</p></div>' for t, d in sy["items"])
    page = replace_section_body(page, "symptoms", f"""
  <div class="local-shell">
    <header class="local-section-header">
      <p class="local-eyebrow">{esc(sy['eyebrow'])}</p>
      <h2>{h2}</h2>
      <p>{esc(sy['intro'])}</p>
    </header>
    <div class="local-grid local-grid--three">
      {cards}
    </div>
  </div>
""")

    # Visit process.
    pr = c["process"]
    steps = "\n".join(f"      <li><strong>{esc(t)}</strong>{esc(d)}</li>" for t, d in pr["steps"])
    page = replace_section_body(page, "process", f"""
  <div class="local-shell">
    <header class="local-section-header">
      <p class="local-eyebrow">{esc(pr['eyebrow'])}</p>
      <h2>{esc(pr['heading'])}</h2>
    </header>
    <ol class="local-process">
{steps}
    </ol>
  </div>
""")

    # Optional preparation block (only some pages have it).
    if "prepare" in c:
        span = find_section(page, "prepare")
        if span is None:
            raise ValueError("prepare copy given but the page has no preparation section")
        p = c["prepare"]
        page = replace_section_body(page, "prepare", render_copy_block(p, p["asideTitle"], p["asideItems"], aside_extra(page[span[0]:span[1]])))

    # Related services: keep the links, rewrite the intro.
    if "relatedIntro" in c:
        span = find_section(page, "related")
        if span:
            s, e = span
            block = re.sub(r"(</h2>\s*<p>)[\s\S]*?(</p>)", lambda m: m.group(1) + esc(c["relatedIntro"]) + m.group(2), page[s:e], count=1)
            tag = open_tag(page, s, "related")
            block = tag + block[block.find(">") + 1:]
            page = page[:s] + block + page[e:]

    # Repair stories from this city.
    if "proof" not in c:
        pass  # No repair story fits this page; keep the page as it is here.
    elif (at := page.find('data-content-recovery="repair-proof"')) >= 0:
        proof = render_proof(c["proof"], c["cityLabel"])
        s = page.rfind("<section", 0, at)
        e = page.find("</section>", at) + len("</section>")
        page = page[:s] + proof + page[e:]
    else:
        proof = render_proof(c["proof"], c["cityLabel"])
        target = find_section(page, "related") or find_section(page, "faq")
        page = page[:target[0]] + proof + "\n\n" + page[target[0]:]

    # FAQ, visible and structured.
    faq = c["faq"]
    items = "\n".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in faq["items"])
    s, e = find_section(page, "faq")
    h2 = re.search(r"<h2>([\s\S]*?)</h2>", page[s:e]).group(1)
    page = replace_section_body(page, "faq", f"""
  <div class="local-shell">
    <header class="local-section-header">
      <p class="local-eyebrow">Frequently asked questions</p>
      <h2>{h2}</h2>
    </header>
    <div class="local-faq-list">
      {items}
    </div>
  </div>
""")
    page = rewrite_faq_schema(page, faq["items"])

    # Closing call to action.
    page, n = re.subn(r'(<section class="local-cta">[\s\S]*?</h2>\s*<p>)[\s\S]*?(</p>)',
                      lambda m: m.group(1) + esc(c["ctaText"]) + m.group(2), page, count=1)
    assert n == 1, "cta"
    return page


def rewrite_faq_schema(page, items):
    def fix(match):
        attrs, raw = match.group(1), match.group(2)
        data = json.loads(raw)
        found = False

        def walk(node):
            nonlocal found
            if isinstance(node, list):
                for x in node:
                    walk(x)
            elif isinstance(node, dict):
                if node.get("@type") == "FAQPage":
                    node["mainEntity"] = [{"@type": "Question", "name": q,
                                           "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in items]
                    found = True
                for v in node.values():
                    walk(v)

        walk(data)
        if not found:
            return match.group(0)
        return f"<script{attrs}>\n{json.dumps(data, indent=2, ensure_ascii=False)}\n</script>"

    return re.sub(r'<script\b([^>]*type="application/ld\+json"[^>]*)>([\s\S]*?)</script>', fix, page)


PART_NUMBER = re.compile(r"\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{2,}-?[A-Z0-9]{4,}\b")


def check_copy(name, c):
    """Return problems in a copy file: part-number-like tokens, other-city stories."""
    problems = []
    city = name.split("-")[0]
    for story in c.get("proof", {}).get("stories", []):
        if story.get("cityLabel"):
            # A story from another city, or from just outside this one, must say so on its card.
            near = story["cityLabel"] == f"Near {c['cityLabel']}"
            if (city in story["slug"] and not near) or c["cityLabel"] == story["cityLabel"]:
                problems.append(f"{name}: story {story['slug']} has a needless cityLabel")
        elif not story["slug"].startswith(city) and city not in story["slug"]:
            problems.append(f"{name}: story {story['slug']} is not from {city}")
        if not os.path.exists(os.path.join(ROOT, "repair-cases", story["slug"] + ".html")):
            problems.append(f"{name}: missing story {story['slug']}")
        if not os.path.exists(os.path.join(ROOT, story["image"])):
            problems.append(f"{name}: missing image {story['image']}")
    allowed = set(c.get("modelNumbers", []))
    text = json.dumps({k: v for k, v in c.items() if k != "modelNumbers"}, ensure_ascii=False)
    text = re.sub(r'"(slug|image)": "[^"]*"', "", text)
    for token in set(PART_NUMBER.findall(text)):
        if token not in allowed and not token.isdigit():
            problems.append(f"{name}: unexpected code-like token {token} (model numbers must be listed in modelNumbers)")
    return problems


def main(argv):
    check = "--check" in argv
    names = [a for a in argv if not a.startswith("--")]
    files = sorted(f[:-5] for f in os.listdir(COPY_DIR) if f.endswith(".json"))
    if names:
        files = [f for f in files if f in names]
    problems, changed = [], []
    for name in files:
        c = json.load(open(os.path.join(COPY_DIR, name + ".json"), encoding="utf-8"))
        problems += check_copy(name, c)
        path = os.path.join(ROOT, c["page"])
        before = open(path, encoding="utf-8").read()
        after = apply(before, c)
        if after != before:
            changed.append(c["page"])
            if not check:
                open(path, "w", encoding="utf-8").write(after)
    for p in problems:
        print("PROBLEM", p)
    print(json.dumps({"checked": len(files), "changed" if not check else "would_change": changed}, indent=2))
    return 1 if problems or (check and changed) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
