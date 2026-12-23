# Map of mathematics

Open `dist/mathmap.html` in a browser. It is self-contained and works offline.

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

- `data/bridges.txt`: long-range links, `id | id | label`. The label may be empty. They do not affect positions.

Then run `npm run build`. It stops on unknown ids, duplicates, prerequisite cycles and invalid LaTeX.
Positions are recomputed on each build, so adding fields can shift the map.
