# Map of mathematics

A 3D map of 368 fields of mathematics with 4718 definitions, theorems, algorithms and open problems.
Open `dist/mathmap.html` in a browser. It is self-contained and works offline.

- Opening a field shows its definitions and milestones in learning order, its named connections and standard references.
- Opening an entry shows what it needs, what it is used for, and the matching Mathlib declarations where they exist.
- *Find a path* links any two entries; *Another path* gives alternatives.

**Status of the content.** The texts were written with AI assistance. The field descriptions and the entries in
`data/concepts/01-*` to `20-*` were fact-checked in a first round, the entries in `data/concepts/4*` and `5*`, the Mathlib links
(by name only) and the labels in `data/bridges.txt` in a second, weaker one (`review/factcheck-2.md`). The second round found 15 of 21
errors planted as a test, so **expect some errors to remain**. The labels in `data/entry-links.txt` have been read once, without looking them up.

## Editing the data
- `data/clusters/*.md`: one file per area. First line: `# id | Name | colour`. Each field:

      ## id | Name | size 1–3 | MSC code
      near: ids of closely related fields (these determine positions)
      pre: ids of prerequisites (must not form a cycle)
      thm: Theorem; Theorem; ...
      Description, with $LaTeX$.

- `data/concepts/*.md`: smaller entries (definitions, theorems, open problems, algorithms) under the field they belong to:

      ## field-id
      Name | def, thm, conj or algo | optional ids of related entries
      One line of text.

  The id is made from the name (`Zorn's lemma` → `zorns-lemma`). If the text contains the multi-word name of another entry, the two are linked automatically.

- `data/bridges.txt`: long-range links, `id | id | label`. The label may be empty. An end may be an entry instead of a field (preferred if the connection is about that entry): it is shown there, and the two fields inherit the link, so paths still find it. They do not affect positions.
- `data/entry-links.txt`: theorems that join two entries, `id | id | label` with a label required. They name what would otherwise be a bare "See also", and the fields do not inherit them. Only real theorems and constructions belong here.
- `data/ambiguous.txt`: names with several meanings ("linear system"), to keep the automatic links from confusing them.

Then run `npm run build`. It stops on unknown ids, duplicates, prerequisite cycles and invalid LaTeX.
Positions are recomputed on each build, so adding fields can shift the map.

- `WRITING.md` says how entries are written.
- `data/links/*.txt` adds `needs:`, `lean:` and `read:` lines to existing entries.
- `lean:` names must be in `data/lean.json`. To add new ones, download
  [declaration-data.bmp](https://leanprover-community.github.io/mathlib4_docs/declarations/declaration-data.bmp) (JSON despite its name)
  and run `node build/lean.mjs <file>`; it reports names that do not exist.
