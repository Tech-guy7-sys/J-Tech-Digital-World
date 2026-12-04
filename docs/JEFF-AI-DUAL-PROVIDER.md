# Jeff AI dual-provider architecture

Jeff AI uses one shared knowledge-retrieval layer and one consistent response policy, regardless of which model answers.

## Providers
- OpenRouter: primary provider in automatic mode, using the `openrouter/free` route.
- Google AI Studio Gemini: automatic fallback when `GEMINI_API_KEY` is present and `GEMINI_FREE_TIER_CONFIRMED=true`; users can also select a supported Gemini model directly.
- Groq remains an optional fallback provider.

## Current Gemini model IDs
- `gemini-3.8-flash`
- `gemini-3.5-flash-lite`

Gemini 2.5 Flash was retired on OpenRouter on December 1, 2026, so it is not offered in the model selector. Model availability and free-tier eligibility are determined by Google AI Studio and can change. The explicit free-tier confirmation gate remains in place.

## Shared intelligence and response behavior
All providers receive the same relevant curated JT knowledge excerpts, conversation history, approved project context, and attachment text. All providers receive the same Jeff AI system policy and response style: natural, polished, accurate, structured, practical, and useful; recommendations should be relevant rather than forced. The model is not allowed to claim that an app, repository, connector, or deployment was accessed unless a tool result verifies it.

## Automatic routing
Automatic mode tries OpenRouter first, then confirmed Gemini free-tier models, then the optional confirmed Groq free-tier route. Provider errors and quota exhaustion may trigger another explicitly approved free route. No paid fallback is used.

## Secrets
Store `OPENROUTER_API_KEY` and `GEMINI_API_KEY` as Cloudflare Pages/Workers secrets. Set `GEMINI_FREE_TIER_CONFIRMED=true` only when the Google AI Studio project is verified to be on a free tier. Never expose provider keys to browser code.
