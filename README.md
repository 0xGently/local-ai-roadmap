# A Complete Roadmap to Run Local AI in 2027

An interactive roadmap for running AI locally: pick your hardware, follow 6 practical stages, and browse a curated catalog of 60 verified tools and open-weight models.

**Live site: [0xgently.github.io/local-ai-roadmap](https://0xgently.github.io/local-ai-roadmap/)**

## What's inside

- A VRAM picker for 8GB, 16GB, 24GB and 64GB+ on Apple Silicon or NVIDIA GPUs, with model picks for chat, coding, image/video, voice and quantization.
- 6 stages with durations, requirements, unlocks, resource checklists and a checkpoint for each stage.
- A sticky progress bar that saves your completed resources and checkpoints in your browser.
- A searchable catalog of 60 entries with filters for category, stage, VRAM and level.
- A follow link for [@0xGently on X](https://x.com/0xGently).

## How this repository is deployed

The site is static. Binary assets (`cover.png`, `og.png` and the `.woff2` fonts) are stored base64-encoded under `assets-b64/` so they can be committed as plain text. On every push to `main`, the workflow in `.github/workflows/pages.yml` decodes them, assembles the site and deploys it to GitHub Pages.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Author

Made by [@0xGently](https://x.com/0xGently).
