# How entries are written

The map is for people who want to find their way in mathematics: curious explorers, students, and people formalising something. It is **a map, not a textbook**. Opening a field should show what it is about, which definitions it rests on and in which order to learn them, and its milestones. Opening an entry should give a statement precise enough to work from, and show what it needs and what it is used for.

`data/concepts/30-spectral-sequences.md` is the model. Read it first and match its density and tone.

## What to write

- Every field gets a core: the definitions without which its literature cannot be read, the main tools, the milestone theorems, the central examples, and open problems if they really are central. A person who has learned these entries should be able to follow a survey talk.
- Targets, counting existing entries: at least 8 for fields of size 1, about 11 for size 2, about 15 for size 3. The core matters, not the number. Stop when the next entry would be a detail; do not pad.
- Milestones: the theorems, algorithms and open problems that mark the way through the field. Most fields have at least 4, but this is not a quota: **fewer is better than filler**. The theorems on the `thm:` line of the field should have entries of their own, here or elsewhere on the map, unless one is too minor or too vague to state precisely. These are what someone learning or formalising the field works towards.
- Basics first. In thin fields the basic definitions are usually what is missing. Prefer the definition everyone needs to a recent specialised theorem.
- Prefer entries other entries will need. Do not write an entry for something that already exists anywhere on the map: link to it.

## Text of an entry

One line, 35–80 words, LaTeX between `$`. State the definition or theorem with all hypotheses. Then, if there is room: the standard example, a sharp counterexample, the key consequence, or an equivalent characterisation. Give attributions for named results.

- Rigorous. No analogies, no motivation prose, no history beyond a name and a year, no adjectives such as "beautiful", "powerful", "fundamental", "deep".
- No vague claims ("under mild conditions", "in many cases") unless the condition is really technical, and then name it.
- Conventions must be stated when formulas depend on them. Check signs, indices, small cases.
- Only write what you are certain of. If a constant, year or attribution is not certain, look it up or leave it out. In 2026 many proofs of famous open problems were announced by AI companies. Never present an unrefereed one as established; say "announced in ... (..., not yet refereed)". When unsure of the status of an open problem, look it up.
- British spelling (-ise, centre, fibre), as in the rest of the data. Names of entries: sentence case, singular, the usual name in the literature, understandable without its field ("Edge homomorphism", not "Edge").

## Format

    ## field-id
    Name | kind | optional ids of related entries
    Text in one line.
    needs: ids
    lean: Mathlib declarations

- Kinds: `def`, `thm`, `conj` (open problem), `algo`.
- The id is made from the name: accents removed, lower case, apostrophes dropped, everything else that is not a letter or digit becomes `-`. `Kőnig's lemma` → `konigs-lemma`.
- **needs**: 1–4 ids that must be understood to read *this statement*. Entries or fields, but not the entry's own field. Only direct dependencies, no cycles. If B appears only as an example or consequence, it is related, not needed.
- **related ids**: a link that is worth following and is neither the field itself nor in `needs`.
- **lean**: at most 3 declarations that state this very notion or theorem. Search the index, never guess a name. The best one is the main definition or the theorem itself, not a lemma about it. If Mathlib has only a special case or a different notion, leave the line out. Most niche entries have none, and that is fine: a wrong link is worse than no link.

Additions to entries that already exist go to `data/links/*.txt`, never into the entry's file:

    @ entry-or-field-id
    needs: ids
    lean: names
    read: Author, Title; Author, Title

**read** is for fields only: one to three standard references, the ones specialists recommend, with exact author and title. Only books and surveys you are certain exist.
