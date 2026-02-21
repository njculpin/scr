# Sunset City Racers

A sandbox racing MMO game where you build the world around you. Inspired by the original Vector City Racers (2010), built on Polygon Network with modern Web3 infrastructure.

## Features

- **World Building** — Own land and design levels with a built-in editor
- **Vehicle Customization** — Design vehicles for land, air, and sea with adjustable stats (speed, handling, acceleration, mass, brake, power)
- **Brands** — Create your own brand identity with logo, colors, vehicle parts, and sponsorship
- **Racing** — Compete across land, air, and sea environments to earn points and rewards
- **Blockchain** — Built on Polygon for low fees, carbon neutrality, and asset permanence

## Structure

```
scr/
├── api/    # Serverless backend (AWS Lambda + DynamoDB)
├── docs/   # Documentation site (Next.js + Markdoc)
├── web/    # Frontend app (Next.js + Hardhat + Three.js)
```

## Getting Started

### API

```bash
cd api
npm install
cp .env.example .env   # fill in your secrets
npx sls offline        # run locally
```

### Web

```bash
cd web
npm install
cp .env.example .env   # fill in your secrets
npm run dev             # run locally
```

### Docs

```bash
cd docs
npm install
cp .env.example .env.local   # fill in DocSearch keys
npm run dev                   # run locally
```
