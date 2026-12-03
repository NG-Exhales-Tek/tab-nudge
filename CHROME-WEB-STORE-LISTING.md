# Chrome Web Store listing — Tab Nudge v2.1 (draft)

**Status:** For developer-dashboard entry. Do not submit until privacy policy is publicly hosted and final ZIP is tested.

## Name
Tab Nudge — Tab Reminders & Productivity

## Category
Productivity

## Short description
Remember why you opened a tab. Schedule reminders, organize tab tasks, and review forgotten tabs — free and local-first.

## Detailed description
**Close the tab. Not the thought.**

Tab Nudge helps you return to the right tabs at the right time, so open pages do not turn into forgotten tasks.

Features:
- Schedule reminders for open website tabs, with a purpose and category.
- Receive in-page Chrome alerts, desktop notifications, or both.
- Snooze reminders or mark the task complete.
- Use the Tab Inbox to review, search, edit, and complete reminders.
- Review dormant tabs with one daily summary instead of a flood of alerts.
- Pause non-urgent notifications using Focus Mode.
- See local weekly progress and clear completed history.
- Customize appearance, sounds, alert location, and extension badge count.
- Right-click a page or selected text to create a reminder.
- Use the optional side panel to keep tabs on your tasks.

**Privacy:** Tab Nudge uses Chrome tab URLs, titles, activity metadata, and any notes or selected text you explicitly save to provide its functions. The current version stores this information locally in Chrome and does not send it to a developer server or analytics service. It needs access to regular websites to display reminders on the active page.

No account, subscription, or paywall. All features are free.

Support: nudgetab@gmail.com
Optional contributions: https://buymeacoffee.com/ng_exhales
Made with ♥ by NG. Follow on X https://x.com/ng_exhales and LinkedIn https://linkedin.com/in/nitingupta994

## Single-purpose justification
Tab Nudge helps users remember and return to browser tabs by scheduling reminders, keeping tab-task context, and reviewing inactive tabs. Its other features directly support this tab reminder workflow.

## Permission justifications
- **tabs:** Read tab URLs, titles, identifiers, activation/activity timestamps, and status to attach reminders to the right tabs, reopen them, and identify inactive tabs.
- **storage:** Save reminder information, categories, user settings, and completion history locally in Chrome.
- **alarms:** Schedule reminders, daily dormant-tab checks, and maintenance/recovery checks.
- **notifications:** Display user-configured native desktop reminders.
- **offscreen:** Play user-enabled alert sounds from an offscreen audio document.
- **sidePanel:** Offer persistent Tab Inbox access in the Chrome side panel.
- **contextMenus:** Let users create reminders from a right-click menu and capture deliberately selected text.
- **host_permissions (HTTP and HTTPS sites):** Run a content script on ordinary webpages to show an in-page reminder on the user's active page, regardless of which site the user is visiting; tab metadata is also used for dormant-tab review. No access requested to Chrome internal pages.

## Data disclosures to assess in the dashboard
The code accesses **website URLs/titles**, **tab activity metadata**, **user-entered reminder notes/categories**, and **user-selected text**. These are locally processed but still constitute use of user data. Carefully review and disclose the closest offered categories, potentially including **web history / browsing activity**, **website content** (selected text), and **user activity**. Do not claim the extension accesses no user data merely because no server receives it.

**Remote code:** No remotely hosted executable code found in the reviewed source; select 'No' if unchanged in final build.

**Limited Use:** Confirm only after reviewing the final package. The privacy policy includes the required affirmative statement.

## Privacy policy link
**Not ready for submission.** Draft: PRIVACY.md in the private GitHub repository. It must be hosted at a publicly accessible, working HTTPS URL before entering in Chrome Web Store.

## Images
- Store icon: 128 x 128 pixels, already referenced by the extension manifest; verify actual file.
- At least one genuine screenshot: 1280 x 800 pixels is recommended, up to five.
- Small promotional tile: 440 x 280 pixels (required per Chrome's current supplying-images documentation).
Do not substitute AI mockups for authentic screenshots.

## Distribution
Public; free; appropriate supported regions.

## Before final submission
1. Publish privacy policy publicly and confirm it loads without GitHub login.
2. Verify permission explanations and data-use checkboxes against the final source.
3. Validate the exact production ZIP, migration, notification delivery, and user interactions in Chrome.
4. Register/verify Chrome Web Store developer account and enable Google 2-step verification.
5. Upload final ZIP and genuine images, enter listing and privacy fields, then submit for review.
