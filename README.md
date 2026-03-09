# Sunset City Racers

An open-source revival of [Vector City Racers](https://www.gamedeveloper.com/game-platforms/interview-vector-mind-control-talk-i-vector-city-racers-i-flash) (2009), the first browser-based MMO to offer real-time 3D action in Flash. The original game was built by [Mind Control Software](https://www.mmorpg.com/vector-city-racers) for Vector Entertainment using a proprietary 3D engine called V3D. The Flash codebase is gone — this project rebuilds it from scratch.

## The Game

Sunset City Racers is a **top-down MMO racing game**. Players:

- **Design their car** — Click-and-pull body editing, choose wheels, engines, and paint jobs. Stats (speed, handling, acceleration, mass, brake, power) are derived from the vehicle's geometry.
- **Explore the city** — Drive around open-world environments, discover new areas, and interact with the world.
- **Race** — Compete in circuit races, time trials, and multiplayer events across land, air, and sea.
- **Obstacle courses** — Navigate ramps, jumps, and challenges to earn rewards.
- **Collect items** — Gather flags, stars, coins, and "Rollers" (the in-game currency) to unlock upgrades and new cities.
- **Customize garages** — Personalize your space and show off your collection.
- **Chat with friends** — Social features built directly into the game world, not in separate browser windows.
- **Create brands** — Build your own vehicle brand with custom logo, colors, parts, and sponsorship.

### Heritage

The original VCR featured 5 vehicle brands (Grid Motors, Mass Ballistic, Odonata Swift, Switchblade, Opter Loco), 13 explorable cities, ModShops for upgrades, and a cel-shaded vector art style. This revival aims to honor that aesthetic and gameplay while modernizing the technology.

> *"It was the place where I made my first steps on the English-speaking Internet"* — a former player, reflecting on VCR's impact a decade later.

## Tech Stack

```
scr/
├── api/    # Serverless backend (AWS Lambda + DynamoDB + S3)
├── docs/   # Documentation site (Next.js + Markdoc)
├── web/    # Frontend app (Next.js + Three.js + Tailwind CSS)
```

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js, React, Tailwind CSS |
| 3D Engine | Three.js, @react-three/fiber, @react-three/drei, @react-three/cannon |
| State | Zustand |
| Backend | Serverless Framework, AWS Lambda, DynamoDB, S3 |
| Storage | IPFS (Filebase), AWS S3 |

## Getting Started

### API
```bash
cd api
npm install
cp .env.example .env   # fill in your secrets
npx sls offline        # run locally on port 8000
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

## Project Documentation

| Document | Description |
|----------|-------------|
| [CLAUDE.md](CLAUDE.md) | AI agent guidance for working in this codebase |
| [Style Guide](STYLE_GUIDE.md) | Visual identity, color palette, TypeScript standards, component patterns |
| [Issues / Tickets](ISSUES.md) | Known issues and feature tickets (copy to GitHub Issues) |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards and enforcement |
| [Standard Operating Procedures](STANDARD_OPERATING_PROCEDURES.md) | Development workflow, review, deployment, and release processes |

## Contributing

1. Read the [Code of Conduct](CODE_OF_CONDUCT.md) and [Standard Operating Procedures](STANDARD_OPERATING_PROCEDURES.md)
2. Check [Issues](ISSUES.md) for open tickets or create a new one
3. Fork the repo, create a feature branch from `main`
4. Follow the [Style Guide](STYLE_GUIDE.md)
5. Submit a Pull Request with a clear description

## License

This project is open source. See individual package licenses for details.

---

*Sunset City Racers is a community-driven revival. The original Vector City Racers was developed by Mind Control Software for Vector Entertainment. This project is not affiliated with the original developers.*
