# Zkouška trenér · Anatomie & První pomoc

A playful trainer for Czech practice exams in **anatomy** (*Zkušební test anatomie* A/B) and **first aid** (*Zkušební test první pomoc* A/B) for a massage course.

**Live:** https://rumukh.github.io/zkouska-trener/

- ➜ New questions only: batches of up to 10 unanswered questions per subject or across both subjects, with immediate explanations. Every answer counts toward coverage, even a mistake.
- 🎯 Daily practice with spaced repetition (Leitner boxes): reserve 3 of 10 places for new questions when available, then prioritize due reviews.
- ⚡ 60-second blitz with a personal record
- 📝 Mock exam: a full A or B test in its printed order, with a PROSPĚL/NEPROSPĚL result
- 🩹 Mistakes review, 📖 browse everything
- An explanation and a memory hook for every answer (Czech and/or Russian)
- Optional Russian line-by-line translation (**Settings → Ruský překlad pod textem**)
- Works offline (PWA); progress is stored only in your browser

Answers follow the course's answer keys. Where a key differs from textbooks or current ERC guidelines, a ⚠ note explains it.

Data: `src/questions.json`, `src/explanations.json` → `python3 tools/build_data.py` → `data.js`. No build step otherwise.

## Diagnostika · analýza těla

[Study hub](https://rumukh.github.io/zkouska-trener/#diagnostika) · [Czech handout, v6](prirucka.html).
The five chapters include six zoomable diagrams. The 25 bilingual practice situations in `diagnostika.js` link to a chapter and numbered table row. They are study prompts, not official exam questions or clinical diagnoses. Their `diag` IDs use the existing local progress store but do not enter the 141-question exam pool. Review by chapter, in mixed sets of five, by mistakes, or only unanswered cases. Keep IDs stable when extending the set.
