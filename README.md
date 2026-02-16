# Chat app (Angular)

JSON-driven chat UI. Run from the **project root** (one level above `chat/`).

## Requirements

- **Node.js ≥ 18.19** (Angular CLI requirement).  
  The project includes `.nvmrc` with `24` — if you use nvm, run **`nvm use`** in the CHAT folder so the same Node version is used everywhere (including by the IDE when it runs scripts).

## Run

From the **CHAT** folder (where `package.json` and `angular.json` are), in a terminal where Node is ≥ 18.19 (e.g. after `nvm use` or with Node 24 as default):

```bash
npm install
npm run start
# or: ng serve
```

Then open http://localhost:4200

**If the IDE runs `npm run start` with Node 18.18:** run `ng serve` (or `npm run start`) from your system terminal, where `node -v` is already v24. Or run **`nvm use`** in the CHAT directory and set nvm default to 24 so new processes use it.

## Structure

- **Project root**: `package.json`, `angular.json`, `src/`
- **App**: `src/app/app.component.ts` → `<app-chat-page />`
- **Chat feature**: `src/app/chat/` (models, services, components)
- **Styles**: `src/styles.scss` (chat UI)
- **Assets**: `src/assets/` (bot-chat.svg, user-chat.svg, file.svg, remove.svg, send.svg)

If you added the Angular app yourself, the chat feature also lives in the top-level `chat/` folder; the running app uses the copy under `src/app/chat/`.
