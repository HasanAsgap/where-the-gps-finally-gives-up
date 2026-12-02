# Where the GPS Finally Gives Up

[![make.fun](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

One line a GPS says out loud at the moment it finally gives up on you, for the [make.fun bounty "Where the GPS Finally Gives Up"](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) ($2, winner-takes-all).

## The line

> You have missed this turn six times. I quit. The field ahead is your destination now — ask the cow, it lives here.

## How it works

`main.ts` (Node 22, standard library only) reads the line from `entry.txt` in the repository root, validates it (UTF-8, 1–200 characters, not whitespace-only, exactly one line, no control characters) and writes it byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), where the gate reads it. Deterministic: the same input always produces the same output, verified by SHA-256.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT
