# Viral AI One-Line Jokes

Entry for make.fun bounty `u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`
(Viral AI One-Line Jokes, $2, winner takes all, closes 2026-12-08T16:10:00Z).

## What it does

`main.ts` (Node 22+, stdlib only, no network, no secrets) writes a single
original one-line joke to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when set, e.g. for local runs).

## The joke

> I told ChatGPT I was lonely, and it said, "I can't feel your pain — but I can summarize it in three bullet points."

115 characters, one line, within the 280-character limit. Original work,
written for this bounty: setup (loneliness) → sharp twist (the AI cannot feel
pain, but offers to summarize it in bullet points — a true, recognizable
observation about how chatbots respond).

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Grade locally

```sh
node ../u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-kit/cli/makefun.mjs grade-local \
  --kit ../u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-kit \
  --bot . --driver process --worktree
```
