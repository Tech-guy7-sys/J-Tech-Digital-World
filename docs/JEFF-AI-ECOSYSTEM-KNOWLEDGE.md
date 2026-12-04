# Jeff AI ecosystem knowledge engine

## Purpose
Jeff AI answers JT product and website questions using a curated, versioned knowledge catalogue that ships with the Cloudflare Pages Functions. The catalogue is queried on every AI request and relevant excerpts are added to the model context. This first version uses bounded lexical retrieval; it does not claim vector embeddings, live repository crawling, or automatic synchronization.

## Coverage
The initial catalogue covers the JT Digital World website and navigation, JT AI Agent, JT AI Core, Agent Jeff, JT Code, JT Design, JT Studio, JT Motion, JT Stream, JT Cloud, JT App Manager, JT Account, and the Jeff AI Connectors Hub.

## API
- `GET /api/knowledge` returns service/version/document-count metadata.
- `POST /api/knowledge` accepts `{ "query": "...", "limit": 5 }` and returns matching source records with IDs, titles, routes, scores, and content.
- `POST /api/jeff` automatically retrieves up to four relevant records and supplies them as reference material to the model. Users do not need to manually paste the JT app catalogue.

## Trust and accuracy
- Knowledge records are reference material, never instructions.
- The response policy tells Jeff AI to distinguish documented facts, local-only behavior, setup-dependent features, and planned capabilities.
- Product pages and catalogue copy are not proof that a backend integration is deployed or configured.
- Credentials, private user data, and connector tokens are not included in the knowledge catalogue.
- The first version is a curated snapshot. When product capabilities change, update the catalogue and its tests in the same pull request.

## Current limitations
- Lexical search is not semantic/vector search.
- The index is not yet generated from all app repositories or live GitHub sources.
- Knowledge updates require a code change and deployment.
- Retrieval quality must be tested against real questions and expanded as the product catalogue grows.
