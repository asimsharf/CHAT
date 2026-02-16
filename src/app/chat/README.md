# Chat feature (JSON-driven, server-driven UI)

Dynamic chat UI driven by a Flow spec. All messages and blocks come from state; no hardcoded content in templates.

## Integration

1. **Copy the `chat` folder** into your Angular app (e.g. `src/app/chat/`).

2. **Copy assets**  
   Put these SVGs in `src/assets/` (or set `CHAT_ASSETS_PATH` in `chat/constants/assets.ts`):
   - `bot-chat.svg`
   - `user-chat.svg`
   - `file.svg`
   - `remove.svg`
   - `send.svg`

3. **Use global styles**  
   Include the chat styles (your existing `styles.scss` or compiled `styles.css`) in `angular.json` or in the root component so `.chat-frame`, `.bubble`, `.composer`, etc. are available.

4. **Bootstrap the chat**
   - **Standalone:** Import `ChatPageComponent` and use `<app-chat-page />` in your app component or a route.
   - **NgModule:** Import `ChatModule` and use `<app-chat-page />` where needed.

5. **API**  
   Replace `ChatApiService.next()` with real HTTP when moving from dummy flow to server-driven steps.

## Structure

- **Models** (`chat/models/chat.models.ts`): `ChatBlock`, `ChatMessage`, `FlowSpec`, `StepSpec`, `ChatEvent`, `ApiNextResponse`.
- **Services:** `ChatStoreService` (state), `FlowEngineService` (flow + events), `ChatApiService` (dummy API).
- **Data:** `chat/data/chat-flow.const.ts` – dummy flow with welcome, contact details, quick replies, error card, eligibility card, upload step.
- **Components:** `ChatPageComponent` → `ChatRendererComponent` → `BlockRendererComponent` → block components (BotText, UserText, QuickReplies, ContactDetailsCard, ErrorCard, EligibilityCard, UploadCard). `ComposerComponent` for input/Skip/Upload.

## Flow

- `FlowEngineService.loadFlow(spec)` + `startFlow()` render the start step’s blocks.
- User actions (text, choice, action, upload) are dispatched; local steps use `next` mapping, API steps call `ChatApiService.next()`.
- All UI is driven by `ChatStoreService` state (`messages`, `expects`). Composer mode (text / choice / upload) comes from `expects.type`.
