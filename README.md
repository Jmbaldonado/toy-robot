# Toy Robot Simulator (TypeScript CLI)

## 🧠 Overview
Simulates a toy robot moving on a 5x5 table via CLI commands.

## 🧩 Commands
- `PLACE X,Y,DIRECTION` — e.g. `PLACE 0,0,NORTH`
- `MOVE` — move forward 1 step
- `LEFT` / `RIGHT` — rotate 90° left or right
- `REPORT` — show current position
- `EXIT` — quit program

Invalid moves (off-table) are ignored safely.

## ⚙️ Setup

### 1. Install dependencies
```bash
npm install
