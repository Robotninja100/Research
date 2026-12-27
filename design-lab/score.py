#!/usr/bin/env python3
"""Vergelijkt de voorspelling van een ronde met de oordelen. Gebruik: python3 design-lab/score.py 02

Precies goed zegt weinig als bijna alles hetzelfde cijfer krijgt. Daarom telt vooral de volgorde:
van elk paar sites met een verschillend cijfer, hoe vaak wees de voorspelling de mooiste aan?
Gokken geeft 50 procent."""
import json, sys
from itertools import combinations
from pathlib import Path

DELEN = ['cijfer', 'kleur', 'letter', 'beweging', 'indeling', 'beeld']
map_ = Path(__file__).parent / 'rondes' / sys.argv[1]
echt = {o['site']: o for o in json.loads((map_ / 'oordelen.json').read_text())['oordelen']}
gok = {s['id']: s for s in json.loads((map_ / 'voorspelling.json').read_text())['sites']}

def paren(rijen):
    """Aandeel paren in de goede volgorde. Een gelijke voorspelling telt half."""
    punten = [0.5 if a[0] == b[0] else float((a[0] > b[0]) == (a[1] > b[1]))
              for a, b in combinations(rijen, 2) if a[1] != b[1]]
    return f'{100 * sum(punten) / len(punten):.0f}% van {len(punten)} paren' if punten else 'geen verschil in cijfers'

for deel in DELEN:
    rijen = [(gok[i][deel], echt[i][deel]) for i in gok
             if gok[i].get(deel) is not None and echt.get(i, {}).get(deel) is not None]
    if not rijen:
        continue
    cijfers = [e for _, e in rijen]
    vaakst = max(set(cijfers), key=cijfers.count)
    print(f'{deel}: gemiddeld {sum(cijfers) / len(cijfers):.2f}, precies goed {sum(g == e for g, e in rijen)} van {len(rijen)}, '
          f'altijd {vaakst} gokken {cijfers.count(vaakst)}, volgorde goed {paren(rijen)}')
for i, s in gok.items():
    if s.get('soort') == 'tegenproef' or abs(s['cijfer'] - echt[i]['cijfer']) > 1:
        print(f"  {i} ({s['soort']}): voorspeld {s['cijfer']}, gekregen {echt[i]['cijfer']}")
