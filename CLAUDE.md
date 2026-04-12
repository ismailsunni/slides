# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A collection of presentations built with [Marp](https://marp.app/) — markdown files that compile to HTML slides.

## Commands

- `npm run serve` — start dev server with live reload
- `npm run build` — build all slides to `dist/` as HTML
- `npm run build:pdf` — build all slides to `dist/` as PDF

## Structure

- Each presentation lives in its own directory (e.g., `going-ohara-3/`)
- Slide decks are `slides.md` files with Marp frontmatter (`marp: true`)
- `README.md` in each directory contains raw notes, data points, and planning material
- Content is primarily in Indonesian/Bahasa

## Marp Slide Conventions

- Use `---` to separate slides
- Frontmatter: `marp: true`, `theme: default`, `paginate: true`
- First slide is the title slide
