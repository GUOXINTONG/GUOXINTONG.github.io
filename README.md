# Xintong Guo — AI Research

Live site: https://guoxintong.github.io/
Repository: https://github.com/GUOXINTONG/GUOXINTONG.github.io

Research interests: **Streaming Video Understanding** and **Omni full-duplex models** (both current).

Publications: AURA 2.0 (arXiv 2026, co-first author), AURA (ICLR 2027, co-first author), MemInStream (arXiv 2026), FastBench (ICLR 2027 submission; not an acceptance claim), X-Stream (ECCV 2026), PhoStream (ICML 2026), plus two earlier image-retrieval papers (CWIT 2019, Information 2022). Reference list: [Google Scholar](https://scholar.google.com/citations?user=56UUeB8AAAAJ&hl=en).

## Editing

- `content.js`: verified paper metadata, authors, summaries, and links. `publications` are the full cards; `earlier` is the compact "Earlier work" list.
- Run `node build.mjs` after changing paper metadata. This generates the publication cards, the earlier-work list, and the filter counts in `index.html`, so all papers remain readable without JavaScript and can be indexed.
- `index.html`: biography and research interests, navigation, updates, and contact.
- `style.css`: responsive academic layout, typography, and colors. The palette is inspired by Claude: warm ivory paper (`#FAF9F5`), clay accent (`#D97757`), olive and kraft secondaries, and Newsreader serif headings. All colors are CSS variables on `:root`, with a warm-charcoal dark theme (follows the system setting; the header button switches it and remembers the choice).
- `script.js`: progressive enhancement for publication filters, navigation, the figure lightbox, and scroll reveal.
- `portrait.jpg`: owner-supplied original photo, converted from HEIC and resized proportionally. Metadata is not retained. No generative modification or cropping.

No dependencies are required. Preview with `python3 -m http.server 8000`.

## Publishing

GitHub Pages serves `main / (root)`. Upload `index.html`, `style.css`, `script.js`, `content.js`, `build.mjs`, `favicon.svg`, `portrait.jpg`, the paper figures, `project-*.svg`, the two school logos, and this README to update the website. The optional `.nojekyll` disables Jekyll processing.

External Google Fonts have local fallbacks. No tokens or credentials belong in this repository.

## Content provenance

Paper titles, author order, and technical summaries were checked against the supplied arXiv pages on 2026-10-24. Conference labels follow the owner; ICML and ECCV labels are also present on the linked project resources. AURA was accepted to ICLR 2027 (owner, 2026-12-20). The FastBench ICLR 2027 submission status was supplied by the owner and does not imply acceptance. Paper figures are owner-supplied aura.jpg, phostream.jpg, xstream.jpg, and fastbench.png, displayed without cropping. Experience and education were read from the owner’s LinkedIn profile on 2026-10-24: https://www.linkedin.com/in/xintong-terry-guo/. Biography uses the supplied Chinese name 郭欣桐 and English name Terry.

AURA 2.0 and MemInStream were added on 2026-12-11 from the Google Scholar profile; titles, author order, co-first marks (AURA 2.0: Shuhan Li, Huankang Guan, Xintong Guo, Yang Bo, Yuyang He, Dunyuan Xu, Jingyan Chen), and code/project/model links were checked against the arXiv PDFs. Scholar lists AURA 2.0 under both its working title and its arXiv title; the site uses the arXiv title. Their figures, aura2.jpg (AURA 2.0 framework overview) and meminstream.jpg (MemInStream teaser, Figure 1), are taken from the arXiv papers and resized only. The two earlier papers were checked against Crossref (DOIs 10.1109/CWIT.2019.8929919 and 10.3390/info13030106).

Include all six paper images when publishing. Click a paper figure to view the full-resolution original.

AURA co-first authors are marked with * per the owner: Xudong Lu, Yang Bo, Jinpeng Chen, Shuhan Li, Xintong Guo, Huankang Guan.
University marks are used to identify education: McMaster official brand asset (https://brand.mcmaster.ca/app/uploads/2024/03/McMaster-logo.png), Beihang official emblem (https://www.buaa.edu.cn/xygk/jrbh0116old/bhxh.htm). Publish mcmaster-logo.png and beihang-logo.jpg alongside the site files.

Projects section: owner-confirmed participation in Ericsson Cloud RAN, BiSheng Compiler, and Huawei Cloud HetuEngine. Product summaries use the official links displayed on each entry. Individual contribution scope is intentionally limited to confirmed information. Project entries are edited in index.html. Stylesheet version is bumped for browser cache refresh.

Project figures (project-*.svg) are original conceptual illustrations, not official product architecture diagrams or logos. Publish all three SVG files with index.html and style.css.
