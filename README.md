# BATUTA AI Web — Project A (SDD Pipeline)

> A/B Testing: This project implements BATUTA AI using the full SDD (Spec-Driven Development) pipeline from batuta-dots.

## What is BATUTA AI?

A web platform where users register and connect with personalized AI agents. Think OpenClaw's persistent agent model, with LangChain's clean developer experience.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + TypeScript |
| Backend | FastAPI + Python 3.12 |
| Auth | JWT + OAuth2 (GitHub, Google) |
| Database | PostgreSQL + SQLAlchemy |
| Agent SDK | Claude Agent SDK |
| Testing | Pytest + Playwright |

## A/B Testing Protocol

This project follows the **SDD methodology**:
1. Every feature starts with `/sdd-explore` → understand the problem
2. `/sdd-propose` → create a proposal with cost-benefit
3. `/sdd-spec` + `/sdd-design` → specification and architecture
4. `/sdd-tasks` → break into implementable tasks
5. `/sdd-apply` → implement with skill guidance
6. `/sdd-verify` → validate via AI Pyramid

**Control project** (same features, no SDD): [batuta-web-control](https://github.com/jota-batuta/batuta-web-control)

## Metrics Tracked

- Time to completion (commit timestamps)
- Code quality (lint errors, type errors, test coverage)
- Documentation quality (lines, clarity)
- Post-implementation bugs
- Architecture adherence
- Code reuse from skill patterns

## Getting Started

```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend && pip install -e ".[dev]" && uvicorn app.main:app --reload
```

## Visual Identity

Inspired by LangChain's design language:
- Dark theme (#030710 background, #7FC8FF cyan accents)
- JetBrains Mono for code, Inter for UI
- Card-based layouts with hover elevation
- Scroll-triggered hero animations
