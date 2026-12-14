# ITM Gwalior — official website and CMS

The official website for the Institute of Technology and Management, Gwalior is live at **[www.itmgoi.in](https://www.itmgoi.in/)**.

This repository contains the website and its supporting content-management system. It is a collaborative project covering the public-facing React application, FastAPI services, PostgreSQL data layer, role-based content editing, and deployment configuration.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Framer Motion, React Query |
| Backend | FastAPI, SQLAlchemy 2, Alembic |
| Database | PostgreSQL |
| Authentication and access | JWT, Argon2id, role-based access control |
| Storage | S3-compatible object storage |
| Deployment | Docker Compose, nginx, Let's Encrypt, GitHub Actions |

## Repository layout

| Path | Purpose |
|---|---|
| `frontend/` | Public website and admin/editor interfaces |
| `backend/` | FastAPI application, database models, migrations, and API routes |
| `deploy/` | Production deployment, nginx, backup, and restore configuration |
| `docs/` | Architecture, API, RBAC, demo, and requirement documentation |
| `postman/` | API collection |
| `.github/workflows/` | CI and deployment workflows |

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [API reference](./docs/API.md)
- [Role-based access control](./docs/RBAC.md)
- [Demo guide](./docs/DEMO.md)
- [Requirement coverage](./docs/REQUIREMENT_COVERAGE.md)
- [Deployment guide](./deploy/DEPLOY.md)
- [Backup and restore](./deploy/RESTORE.md)
- [Original implementation plan](./BACKEND_IMPLEMENTATION_PLAN.md)

## Local development

The local development workflow uses Docker for the backend dependencies and npm for the frontend. See the relevant backend and deployment documentation for environment setup and commands.

Do not copy development credentials into a deployed environment. Use unique production secrets, rotate any credentials that have ever been committed, and keep environment files and private keys out of version control.

## Project status

The public website is deployed. This repository also contains the application source, CMS functionality, and operational documentation used to develop and maintain the system.

## License

Internal project for the Institute of Technology and Management, Gwalior.