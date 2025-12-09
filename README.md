## SVG alert overlay

This is a demo project to show how to highglight components on a SVG diagram.  For example, to highlight components in a diagram that have error or warning conditions. 

Load any SVG diagram, map component names to statuses, and add halos/colour to show health. The default view includes a richer datacenter sample, a status toolbar, and a clickable inventory to blink components.

### Run

Run `make run` (starts a tiny Python HTTP server in the background and opens the page) or open `svgalert.html` with your own local server. If you open via `file://`, the app will fall back to an embedded copy of the sample diagram (upload still works).

### How it works

- Shapes or groups with `data-name="component1"` (preferred) or `id="component1"` can be targeted.

- Status keys: `ok`, `warn`, `critical`, `offline`. Update the `statusPalette` in `svgalert.js` to change colors or add more.
- The script finds matching nodes, adds a glow via stacked drop-shadows, strokes them, and draws a tiny label above each hit. Default sample SVG lives in `sample-diagram.svg`.
- The inventory list shows all named elements; clicking any row blinks the matching element and scrolls it into view.
- Upload a new SVG with the file picker to try your own diagram (large sample is loaded by default).
- Pick a status in the swatches, then click components in the SVG or list to set that status; clicking again clears it. Clicking the same swatch again deselects it, so clicks only blink/scroll without changing status.
- Clicking a status swatch blinks all components currently holding that status and keeps that swatch selected for subsequent clicks.
- The default diagram is `sample-diagram-large.svg` (large canvas, use zoom/scroll). Zoom with the buttons or mouse wheel; the diagram pane scrolls for large canvases.
- Zoom with the buttons or mouse wheel; the diagram pane scrolls for large canvases.

### Tweaks

- To change the halo look, adjust the `.has-status` styles in `svgalert.css`.
- If your diagram already has fills you want to preserve, remove the `.status-fill` class assignment in `svgalert.js`.
- You can add badges or icons by extending `applyLabel` with extra SVG elements placed in the `#status-label-layer`.
