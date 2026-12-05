# AURA

Open `dist/index.html` to use the guide-based assistant offline. Select a repair or enter its model and symptom. Use the follow-up buttons for tools, parts, steps and the job-specific score.

## Local language model

With Python 3 and Ollama running locally, use `ollama list` to find an installed local model. From this directory run `python run.py --model MODEL_NAME` and open the printed loopback URL. Model files must already be installed or downloaded separately. Choose a local model that fits your machine. The assistant sends the question and retrieved guide to Ollama on the same computer. Read the cited steps alongside the generated summary.

## Coverage and retrieval

The starter library contains manufacturer-linked repair and troubleshooting guides across mobiles, tablets, laptops, desktops and accessories. The browser matches model aliases and symptoms, then selects relevant evidence sections for follow-ups. Unmatched questions receive a coverage message. Default responses are assembled from guide fields. The optional local model provides generative RAG over the retrieved record. There is no embedding service, API key, telemetry or hosted inference.

Extend `dist/guides.js` with the exact supported model, task, aliases, symptom matcher, compatible parts, tools, precautions, steps, verification and primary-source URL. Keep distinct revisions separate when part fit or steps differ. Score access, tools, reversibility, part selection and handling from 0 (demanding) through 1 (requires care or verification) to 2 (straightforward). The sum estimates the individual job's ease. It is an editorial judgment.
