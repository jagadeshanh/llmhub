# LLM Hub: AI Tools & Prompt Library for Chrome and Edge

LLM Hub is a new tab extension for finding AI tools, organizing favorites, and saving reusable prompts. Browse ChatGPT, Claude, Gemini, AI coding tools, voice generators, and video tools from one searchable launchpad. Search, copy a prompt, and open a tool ready to paste it. The extension does not send prompts to providers or submit them automatically.

## Explore AI tools by category

- **Frontier AI:** ChatGPT, Claude, Gemini, Mistral, Meta AI, and Microsoft Copilot.
- **AI coding tools:** ChatGPT, Claude, Cursor, OpenAI Codex, Claude Code, Google Antigravity, and GitHub Copilot.
- **Voice:** ChatGPT, Gemini, and ElevenLabs.
- **Video:** Gemini and Runway.
- **More AI tools:** Perplexity and Reka. Add your own HTTPS links and categories for anything missing.

Some tools appear in multiple categories. Cursor and Google Antigravity links open their official websites; their editors may require a separate installation. Access, features, and pricing are controlled by each provider. LLM Hub is an independent directory and is not affiliated with or sponsored by the listed providers.

## Features

- Search tool names and categories, or prompt titles, bodies, and tags. In the search box, use Up/Down to select a matching tool, Enter to open it, and Escape to clear or leave search. Prompt actions are available on each prompt card. Links open in a new tab.
- Pin and reorder favorite tools; add, edit, and remove your own HTTPS links.
- Create, edit, search, and delete prompts. Copy a prompt or choose a tool with **Copy & open**. If clipboard access fails, the prompt remains selectable for manual copying.
- Three editable starter prompts are created once. Light and dark themes, keyboard focus indicators, and responsive layouts are included.
- Search and editing work offline. Provider websites require an internet connection and may require their own accounts.

## Install unpacked

No build or dependencies are required. The repository directory containing `manifest.json` is the unpacked extension.

**Chrome**

1. Open `chrome://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select the repository directory.
3. Open a new tab. Chrome may ask you to confirm the new-tab change.

**Microsoft Edge**

1. Open `edge://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select the repository directory.
3. Open a new tab and confirm the new-tab change if prompted.

After making changes to the files, reload the extension on the extensions page.

## Privacy and permissions

The extension stores prompts, custom links, pins, and theme in the extension page's localStorage on this device. It does not use accounts, API keys, analytics, remote assets, or provider APIs. Removing the extension or clearing its extension data can remove these saved items. Opening an AI tool visits that provider, whose own privacy practices apply; paste a prompt only when you choose to.

The manifest requests no API permissions and no host access. The new-tab override replaces the browser's new-tab page; opening a link needs no access to that site. Clipboard writing occurs only when you choose a copy action.

## Data and upgrades

Version 1 was a static list and did not save preferences or custom entries. Version 2 uses the `llmhub.v2` localStorage key and leaves unrelated existing keys untouched. Its initial write is serialized across open tabs; subsequent starts retain edits and do not recreate deleted starter prompts. If saved data cannot be read or written, an error is shown rather than replacing it. Version 1 cannot display v2 data. Keeping the same extension identity is necessary for a later version to access that data, but removing the extension can delete it. Back up important prompts separately before removing the extension.

Cohere's old Coral web interface was [deprecated by Cohere](https://docs.cohere.com/v2/docs/deprecations), and has been removed from the default list. Reka's old chat URL now redirects to its homepage, so the shortcut points to its current app. Destinations and availability may change by region or require sign-in.

## Verification and browser roadmap

Run `node --check app.js`, `node tests/storage.test.cjs`, and `node tests/catalog.test.cjs`. No build step or dependencies are required. For release, also load unpacked in Chrome and Edge and check keyboard launch, copy and fallback, persistence, and an upgrade under the same extension ID. Test narrow layouts and both color themes.

Firefox is a future target, not part of this Chromium release. Before publishing there, verify its current Manifest V3/new-tab and clipboard behavior, add any required Firefox manifest metadata, test local-storage upgrade and keyboard behavior in Firefox, and package and review it separately. Other browsers require their own compatibility and store review; Chromium compatibility alone does not establish support.
