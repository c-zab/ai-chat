# Andes Agro CRM & AI Assistant

Internal single-page dashboard that blends CRM insights with an AI assistant grounded in Andes Agro Global's quinoa and specialty grain operations.

## Requirements
- Node.js 18+
- npm 9+
- [Ollama](https://ollama.com/) running locally
- `ollama pull llama3` (run once before starting)

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Ensure Ollama is running (default at `http://localhost:11434`).
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features
- CRM-style left panel with tabs for overview, products, clients, and inquiries.
- AI assistant panel that references the mock CRM dataset for grounded responses.
- `/api/chat` endpoint that forwards questions and contextual data to Ollama's `llama3` model.
- Built with Next.js App Router, Tailwind CSS, and vanilla JavaScript for ease of local iteration.

## Notes
- This project is intended for local/internal exploration. No external data sources are used.
- If Ollama is unavailable, the assistant will respond with an error message advising to retry.
