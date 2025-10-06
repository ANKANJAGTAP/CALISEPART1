<!-- # Binary Search Visualizer — Report
- Reset: returns to the first event
- Inputs: user-defined array, random generator, preset best/worst case


---


## Screenshots
(Include three screenshots when submitting: initial view, mid-search, found/not-found.)


---


## Complexity Analysis
- **Time complexity:** Best case `O(1)` (target at initial mid), Average/Worst case `O(log n)` comparisons.
- **Space complexity:** Algorithm itself uses `O(1)` auxiliary space. The visualization records around `O(log n)` events (number of comparisons) so visualization storage is `O(log n)`.


**Short explanation:** On each comparison, Binary Search halves the remaining search interval; solving `n/2^k = 1` gives `k = log2(n)` comparisons in the worst-case.


---


## Reproducibility & Run Instructions
1. Install Node.js 18+.
2. Create the app or copy repository contents.
3. `npm install` (if needed) and `npm start`.
4. Open `http://localhost:3000`.


---


## References
- Algorithm concept: standard algorithm textbooks and online algorithm references.


*End of report (fits within two pages when converted to PDF with default settings).*
```


---


## DEMO_SCRIPT.md


```markdown
# Demo Script (2–4 minutes)


0:00–0:08 — Title screen: "Binary Search Visualizer — Ankan Jagtap"


0:08–0:25 — Show UI layout: left panel (inputs + controls), right panel (array). Explain controls briefly.


0:25–1:05 — Run a random array case: press Random, set target, press Run. Press Play to demonstrate speed. Pause and step through a couple of steps manually.


1:05–1:35 — Show Preset Best: press Preset Best and Run (target is mid). Show it gets found at first compare. Mention O(1) best case.


1:35–2:00 — Show Preset Worst: press Preset Worst and Run (target outside range). Step through until finish; mention O(log n) worst case and show comparisons update.


2:00–2:20 — Open README briefly to show run instructions and report.


2:20–2:30 — Conclude: mention files included and how to submit.


Tips: record at 720p–1080p, keep mouse movements deliberate, speak clearly. Trim start/end silence with a simple video editor if needed.
```


---


## Notes on submission
- Convert `REPORT.md` to PDF (printing to PDF) to create the 2-page report.
- Record the demo using OBS: capture browser window and narrate the steps.
- Zip the whole folder and upload to LMS.


---


## License and attribution
This work was generated to help you complete your assignment. Ensure you adapt it in your own words for submission; follow your institution's plagiarism policy.
 -->
