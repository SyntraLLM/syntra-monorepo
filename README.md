# Syntra LLM Consumer Monorepo

A complete Node.js ecosystem to consume the Syntra LLM hosted on Hugging Face.

## Features

- **LLM Consumption**: Support for Hugging Face Inference API, TGI, and local transformers.js
- **REST API**: Fastify-based server with OpenAPI spec
- **WebSocket Gateway**: Real-time token streaming
- **Queue System**: BullMQ for async tasks
- **SDK**: TypeScript/JavaScript client library
- **CLI Tools**: Command-line utilities for testing
- **Docker & Kubernetes**: Containerized deployments
- **CI/CD**: GitHub Actions pipelines

## Quick Start

1. Clone the repo
2. Install dependencies: `pnpm install`
3. Set up environment: copy `.env.example` to `.env` and fill in HF_TOKEN
4. Run the API server: `pnpm --filter api dev`
5. Test: `curl -X POST http://localhost:3000/v1/generate -H "Content-Type: application/json" -d '{"prompt": "Hello world"}'`

## Structure

- `apps/api`: REST API server
- `apps/gateway`: WebSocket gateway
- `apps/console`: CLI tools
- `packages/core`: Core LLM logic
- `packages/sdk`: Client SDK
- `packages/queue`: Job queue
- `packages/logger`: Logging
- `packages/config`: Configuration
- `packages/shared`: Shared types

## Documentation

See individual package READMEs for details.

**Hugging Face Model:** https://huggingface.co/Syntrallm/syntrallm

## License

MIT
