# AI Summarizer CLI

## Overview

A minimal command-line tool that converts unstructured text into structured insights using an LLM.
It extracts a one-sentence summary, three key points, and sentiment.

---

## Tech Stack

* Node.js (CLI)
* Groq LLM API (OpenAI-compatible)
* dotenv for environment management

---

## Setup

```bash
npm install
cp .env.example .env
```

Add your API key in `.env`:

```
GROQ_API_KEY=your_api_key_here
```

---

## Usage

### Manual input

```
node src/index.js
```

### File input

```
node src/index.js file.txt
```

### Pipe input

```
type file.txt | node src/index.js
```

---

## Example Output

```
=== SUMMARY ===
AI is improving productivity in companies by automating repetitive tasks.

=== KEY POINTS ===
1. Automating repetitive tasks
2. Improving productivity
3. Adoption of AI in business workflows

=== SENTIMENT ===
positive
```

---

## LLM Choice

Initially implemented using OpenAI. Due to quota limitations during development, switched to Groq (OpenAI-compatible API). The architecture remains provider-agnostic.

---

## Prompt Design

The prompt enforces strict JSON output with:

* Fixed schema
* Controlled sentiment labels
* Exactly three key points
* No extra text

This reduces parsing errors and ensures consistent outputs.

---

## Trade-offs

* No schema validation (kept minimal)
* Limited retry handling
* CLI-only (no UI)

---

## Future Improvements

* Add Zod validation
* Add batch file processing
* Add confidence scoring
* Improve key point specificity

---

## Notes

* API key is stored securely using `.env`
* `.env` is excluded via `.gitignore`
* Focused on simplicity and reliability within time constraints
