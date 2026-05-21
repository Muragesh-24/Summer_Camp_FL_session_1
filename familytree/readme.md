# IITK Family Tree — Web Worker + Canvas/SVG Performance Demo

This project is a performance-focused demo using the IITK Family Tree dataset.

It shows how a large interactive tree can be made smooth by separating:

- **Computation** using a Web Worker
- **Rendering** using Canvas or SVG

The demo supports two rendering modes:

1. **Worker + Canvas**
2. **Worker + SVG**

This makes it easy to compare why the final smoothness comes from both the worker and the rendering strategy.

---

## Demo Idea

The original family tree website becomes laggy because a large tree has to be processed and rendered in the browser.

Heavy operations include:

- Loading a large `data.json`
- Traversing the nested tree
- Building a search index
- Computing node positions
- Drawing thousands of nodes and edges
- Handling pan, zoom, and search interactions

If everything runs on the browser main thread, the UI can freeze.

This demo solves that using:

```txt
Web Worker → handles heavy computation
Canvas     → handles efficient rendering