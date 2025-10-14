# 🔍 Visual Product Matcher

> Find visually similar products instantly using AI-powered image search

[![Live Demo](https://img.shields.io/badge/demo-live-success?style=flat-square)](https://vpm.shashwatprojects.xyz/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

**Visual Product Matcher** is a production-ready visual search system that lets users discover similar products by uploading images or providing URLs. Powered by state-of-the-art computer vision and vector similarity search, it delivers sub-second results even at scale.

[**Live Demo →**](https://vpm.shashwatprojects.xyz/)

---

Brief write-up

The Visual Product Matcher enables users to find visually similar products by uploading an image or providing an image URL. The system uses a CLIP (ViT-Base-Patch32) model to generate high-dimensional embeddings that capture visual features of both user input and catalog images. These embeddings are stored and indexed in Pinecone, a vector database optimized for similarity search using Approximate Nearest Neighbor (ANN) algorithms, ensuring sub-second retrieval even at scale.

When a user uploads an image, its embedding is computed and compared against Pinecone’s vector index to retrieve the most similar items based on cosine similarity. A configurable min_score threshold ensures only relevant matches are returned. The matched product IDs are then used to fetch detailed product metadata (name, price, category, image) from a structured SQL database (Turso) managed via Drizzle ORM.

The frontend, built with Next.js, provides an intuitive search interface with image preview, similarity filtering, and responsive design. Backend routes are powered by Hono, enabling modular and lightweight APIs. This architecture cleanly separates concerns — embedding computation, vector similarity search, and metadata retrieval — resulting in a scalable, efficient, and production-ready visual search system.

---

## ✨ Features

-   **🖼️ Image-Based Search** – Upload product images or paste URLs to find visually similar items
-   **⚡ Lightning Fast** – Sub-second search powered by Pinecone's ANN algorithms
-   **🎯 Relevance Tuning** – Configurable similarity threshold for precise results
-   **📱 Responsive Design** – Seamless experience across desktop, tablet, and mobile
-   **🔄 Real-Time Preview** – Instant image preview before searching
-   **🏗️ Scalable Architecture** – Built to handle millions of products efficiently

---

## 🏛️ Architecture

The system employs a three-tier architecture that cleanly separates concerns:

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   Next.js UI    │─────▶│  Hono API Layer  │─────▶│  Vector Search  │
│   (Frontend)    │      │   (Backend)      │      │   (Pinecone)    │
└─────────────────┘      └──────────────────┘      └─────────────────┘
                                  │                          │
                                  ▼                          ▼
                         ┌──────────────────┐      ┌─────────────────┐
                         │   CLIP Model     │      │  Product DB     │
                         │   (Embeddings)   │      │   (Turso)       │
                         └──────────────────┘      └─────────────────┘
```

### How It Works

1. **Embedding Generation** – User uploads an image → CLIP (ViT-B/32) model generates a 512-dimensional feature vector capturing visual semantics
2. **Vector Similarity Search** – Pinecone compares the query embedding against indexed product embeddings using cosine similarity
3. **Metadata Retrieval** – Top matches are enriched with product details (name, price, category, image) from Turso database via Drizzle ORM
4. **Result Delivery** – Filtered results above the similarity threshold are returned to the frontend with real-time previews

**Key Design Decisions:**

-   **Separation of Storage** – Vector embeddings (Pinecone) vs. structured metadata (Turso) optimizes for both similarity search and relational queries
-   **Approximate Nearest Neighbor (ANN)** – Trades marginal accuracy for 100x+ speed improvement over exhaustive search
-   **Configurable Thresholds** – `min_score` parameter allows fine-tuning precision vs. recall trade-offs

---

## 🧰 Tech Stack

### Frontend

-   **[Next.js 15](https://nextjs.org/)** – React framework with App Router, SSR, and ISR support
-   **[Tailwind CSS](https://tailwindcss.com/)** – Utility-first styling for rapid, responsive UI development
-   **[TanStack Query](https://tanstack.com/query)** – Intelligent client-side caching and async state management

### Backend

-   **[Hono](https://hono.dev/)** – Ultra-lightweight (~13KB) web framework with type-safe routing
-   **[Drizzle ORM](https://orm.drizzle.team/)** – TypeScript-first ORM with zero-cost abstractions
-   **[Turso](https://turso.tech/)** – Edge-optimized SQLite for low-latency metadata queries
-   **[Pinecone](https://www.pinecone.io/)** – Managed vector database for similarity search at scale

### AI/ML

-   **[CLIP (ViT-B/32)](https://github.com/openai/CLIP)** – OpenAI's vision-language model via `@xenova/transformers` for browser-based inference
-   **[Gradio Client](https://www.gradio.app/)** – Remote inference and model testing harness

### Infrastructure

-   **[Vercel](https://vercel.com/)** – Zero-config deployment with edge runtime support
-   **[TypeScript](https://www.typescriptlang.org/)** – End-to-end type safety and IntelliSense
-   **[Zod](https://zod.dev/)** – Runtime validation with automatic TypeScript type inference
-   **ESLint + Prettier** – Consistent code quality and formatting

---

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+ and npm/pnpm/yarn
-   Pinecone API key ([get one free](https://www.pinecone.io/))
-   Turso database URL and auth token

### Installation

```bash
# Clone the repository
git clone https://github.com/Shashwat-0077/visual-product-matcher-build.git
cd visual-product-matcher

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
```

### Environment Setup

```env
# Pinecone Configuration
PINECONE_API_KEY=your_api_key_here
PINECONE_INDEX_NAME=your_pinecone_index_name_here
TURSO_DEV_CONNECTION_URL=your_turso_dev_connection_url_here
TURSO_CONNECTION_URL=your_turso_connection_url_here
TURSO_AUTH_TOKEN=your_turso_auth_token_here
NEXT_PUBLIC_PORT=your_port_here
NEXT_PUBLIC_APP_URL=your_app_url_here
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Lint and format
npm run lint
npm run format
```

Visit [http://localhost:3000](http://localhost:3000) to see the app in action.

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

-   OpenAI CLIP for revolutionary vision-language pretraining
-   Pinecone team for making vector search accessible
-   Vercel for incredible developer experience

---

**Built with ❤️ by [Shashwat Gupta](https://github.com/Shashwat-0077)**

[Report Bug](https://github.com/Shashwat-0077/visual-product-matcher-build/issues) · [Request Feature](https://github.com/Shashwat-0077/visual-product-matcher-build/issues)
