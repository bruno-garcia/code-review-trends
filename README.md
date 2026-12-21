# <picture><source media="(prefers-color-scheme: dark)" srcset="app/public/branding/logo-readme-dark.svg"><source media="(prefers-color-scheme: light)" srcset="app/public/branding/logo-readme-light.svg"><img src="app/public/branding/logo-readme-light.svg" height="32" alt="logo"></picture> Code Review Trends

Tracking the adoption of AI code review bots on GitHub.

> [!NOTE]
> **This project is archived.** The site was shut down in December 2026 after its data source, GH Archive, stopped capturing most GitHub events.
>
> - **Why, and what the data showed:** [Bye Code Review Trends](https://brunogarcia.com/posts/2026/code-review-trends/)
> - **The full database:** [bruno-garcia/code-review-trends on Hugging Face](https://huggingface.co/datasets/bruno-garcia/code-review-trends), with every known data gap documented in its dataset card
>
> codereviewtrends.com now redirects to the post. The code below is kept as a reference and is no longer maintained.

## Data & Privacy

All data came from public sources: [GH Archive](https://www.gharchive.org/) (public GitHub events via BigQuery) and the [GitHub API](https://docs.github.com/en/rest) (public repository and pull request metadata). Activity on private repositories was never visible to the pipeline.

The site itself showed aggregate statistics about bot activity. The [published dataset](https://huggingface.co/datasets/bruno-garcia/code-review-trends) is the complete database, so it also includes pull request authors' GitHub usernames, pull request titles and repository names. Its dataset card lists which columns identify people and how to request removal.

## Project structure

| Directory | Description | Details |
|-----------|-------------|---------|
| [`app/`](app/) | Next.js web app (App Router, TypeScript, Tailwind, Recharts) | Server components query ClickHouse directly; client components render charts |
| [`pipeline/`](pipeline/) | Data collection service (TypeScript) | Pulls from BigQuery (GH Archive) and GitHub API, writes to ClickHouse. See [pipeline/README.md](pipeline/README.md) |
| [`infra/`](infra/) | Infrastructure as code (Pulumi, TypeScript, GCP) | Manages ClickHouse VM, networking, firewall, and secrets. See [infra/README.md](infra/README.md) |
| [`db/init/`](db/init/) | Schema + bot reference data | Applied to **all** environments (local, CI, staging, prod) |

## Quick start

```bash
npm install
npm run dev        # Starts ClickHouse (Docker) + Next.js dev server
```

Open http://localhost:3000.

Docker Compose runs ClickHouse and loads `db/init/` (schema + bot data) on first start. Tables start empty; run the pipeline to populate data. To reset the database:

```bash
npm run dev:down && docker volume rm code-review-trends-2_clickhouse-data
npm run dev
```

## Database management

```bash
# Apply schema + bot data to staging (reads creds from Pulumi)
npm run pipeline -- migrate --stack staging

# Apply to prod
npm run pipeline -- migrate --stack prod

# Apply to local ClickHouse
npm run pipeline -- migrate --local

# Preview what would be applied
npm run pipeline -- migrate --dry-run
```

The `migrate` command applies all `db/init/*.sql` files (schema + bot reference data) and syncs the bot registry from `pipeline/src/bots.ts`.

## Running tests

```bash
npm test           # Unit tests (app)
npm run test:e2e   # Playwright e2e tests (needs ClickHouse running)
```

## Infrastructure

Production ClickHouse runs on a GCP VM managed by Pulumi. See [infra/README.md](infra/README.md) for setup and deployment instructions.

## Security

See [SECURITY.md](SECURITY.md) for vulnerability reporting and security practices.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to contribute, and [AGENTS.md](AGENTS.md) for architecture details, conventions, and guidelines.

## License

This project is licensed under the **[Functional Source License (FSL-1.1-Apache-2.0)](LICENSE)** — a source-available license, **not** an open-source license.

See [LICENSE](LICENSE) for full terms and [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.
