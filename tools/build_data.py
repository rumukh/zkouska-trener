#!/usr/bin/env python3
"""Build data.js from src/questions.json + src/explanations.json."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
qs = json.loads((R/'src/questions.json').read_text(encoding='utf-8'))
ex = json.loads((R/'src/explanations.json').read_text(encoding='utf-8'))
missing = [q['id'] for q in qs if q['id'] not in ex]
for q in qs:
    assert sum(o['ok'] for o in q['o']) == 1, q['id']
    q['e'] = ex.get(q['id'], {})
(R/'data.js').write_text('window.QUESTIONS=' + json.dumps(qs, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(qs), 'questions; missing explanations:', missing)
