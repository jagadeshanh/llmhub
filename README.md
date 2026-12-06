# LLM Hub: AI Tools & Prompt Library for Chrome and Edge

<a href="https://www.producthunt.com/products/llmhub-2?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-llmhub-3" target="_blank" rel="noopener noreferrer"><img alt="llmhub - Find AI tools and save reusable prompts in every new tab. | Product Hunt" width="250" height="54" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1345088&amp;theme=light&amp;t=1796569079252"></a>

LLM Hub is a new tab extension for finding AI tools, organizing favorites, and saving reusable prompts. Browse ChatGPT, Claude, Gemini, AI coding tools, voice generators, and video tools from one searchable launchpad. Search, copy a prompt, and open a tool ready to paste it. The extension does not send prompts to providers or submit them automatically.

## Install

Install [LLM Hub from Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/llm-hub-ai-tools-promp/mpljmgofnlalejidafelipngilblkfaf).

Install [LLM Hub from the Chrome Web Store](https://chromewebstore.google.com/detail/llm-hub-ai-tools-prompt-l/glaadblkicebjnmphjfhmbcjjkecidgd?authuser=0&hl=en-GB).

## Light and dark themes

**Light theme**

![LLM Hub in light theme](llm_hub_light.png)

**Dark theme**

![LLM Hub in dark theme](llm_hub_dark.html.png)

## Explore AI tools by category

- **Frontier AI:** ChatGPT, Claude, Gemini, Mistral, Meta AI, and Microsoft Copilot.
- **AI coding tools:** ChatGPT, Claude, Cursor, OpenAI Codex, Claude Code, Google Antigravity, and GitHub Copilot.
- **Voice:** ChatGPT, Gemini, and ElevenLabs.
- **Video:** Gemini and Runway.
- **More AI tools:** Perplexity and Reka. Add your own HTTPS links and categories for anything missing.

Some tools appear in multiple categories. Cursor and Google Antigravity links open their official websites; their editors may require a separate installation. Access, features, and pricing are controlled by each provider. LLM Hub is an independent directory and is not affiliated with or sponsored by the listed providers.

## What you can do

Open a new tab after installing LLM Hub to use your AI launchpad:

- **Find and open AI tools:** Browse categories or search by tool name or category. Links open in a new tab.
- **Add your own links:** Save any HTTPS link with a name and category. Edit or remove your custom tools whenever you like.
- **Keep favorites close:** Pin your frequently used tools and reorder them to suit your workflow.
- **Build a prompt library:** Create prompts with a title, text, and optional tags. Edit, search, or delete them as your needs change. Three editable starter prompts help you get started.
- **Use a saved prompt:** Copy it directly, or choose **Copy & open** to copy it and open an AI tool. Paste the prompt into the tool yourself. If copying fails, you can select the text and copy it manually.
- **Choose your theme:** Switch between light and dark using the Theme button. The layout adapts to different screen sizes.
- **Navigate with your keyboard:** In search, use Up and Down to select a matching tool, Enter to open it, and Escape to clear or leave search. Prompt actions are available on each prompt card.

Your links, prompts, pins, and theme are saved locally on your device. Searching and editing work offline; opening provider websites requires an internet connection and may require an account.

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
