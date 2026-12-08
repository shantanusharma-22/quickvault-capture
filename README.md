# QuickVault Capture

QuickVault Capture is a lightweight, offline-first PWA and iOS Shortcut companion for mobile Obsidian users frustrated by slow vault indexing, plugin startup delays, and iCloud sync freezes. It launches directly into a distraction-free capture editor in under 100ms, stores Markdown and voice notes locally in IndexedDB, and flushes queued notes into a chosen vault inbox folder via Obsidian URI, iCloud Drive file export, or GitHub.

## Original Source

- Problem signal: [Obsidian US App Store Reviews](https://apps.apple.com/us/app/obsidian-connected-notes/id1557175442?see-all=reviews)

## Tech Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS (Offline-first PWA)

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser or add to your iOS Home Screen as a PWA.

## MVP Scope

**In Scope:**
- Sub-100ms instant-open Markdown capture editor backed by offline IndexedDB persistence.
- One-tap voice memo recording queued locally alongside text notes.
- Configurable flush adapters: Obsidian Advanced URI (`obsidian://new`), iOS Share/Files export for iCloud Drive, and direct GitHub vault inbox commit.
- Offline queue status indicator and batch flush controls.
- Companion iOS Shortcut setup guide for lock-screen and Action Button capture.

**Out of Scope:**
- Full vault browsing, backlink graph rendering, or community plugin execution.
- Paid sync servers or user account authentication.
- Conflict resolution for editing existing vault notes.
