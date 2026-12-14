# System Architecture and Data Boundaries

PausePair consists of a single `web/` component built with the Next.js App Router, React, and TypeScript. The package manifest, pnpm lockfile, and build scripts live directly in `web/`. The static build is written to `web/out/` and can be previewed with an HTTP server. The project slug and reserved local Docker Compose project name are both `pausepair`. The project currently has no containers, backend service, cloud account, or deployment configuration.

## From a Private Screen to a Two-Person Activity

1. `web/app/` manages screens, language, keyboard focus, scroll position, and the timer. Unsaved check-in answers and activity progress are held in the tab's memory.
2. `web/lib/core.ts` defines the bilingual activities, recommendations, invitation text, storage validation, and seven-day summaries. It filters by group size and available time, then uses the optional check-in to rank the results. If the user prefers a two-person break and has enough time, the activity from the most recent saved company response in the last seven days can rank first if that response was **Yes**. The reason appears only on the private recommendation screen. Sleep is for personal review and is never used for risk scoring. Users can also choose an activity directly from **Activities**.
3. Invitation text uses only the activity and language. **Invite a classmate · 1 min** on **Today** selects `parallel` directly and skips the check-in. Previously unsubmitted answers do not affect the wrap-up prompt or enter this activity's record. The user can copy invitation text. What happens to the clipboard afterward depends on the device. The site has no service for sending invitations.
4. During handoff, the app sets `pausepair.shared` in `sessionStorage`. The shared screen hides private navigation. The owner confirms with a button after the device is handed back. This is a handoff prompt without identity verification. Reloading loses the activity in progress.
5. The timer counts down to a deadline. A background tab can delay updates to the display. The user still decides whether to mark the break complete when the timer reaches zero.
6. The private wrap-up offers the company question only if the classmate accepted the invitation, the shared activity was marked complete, and the owner has the device back. No option is preselected. The existing save button is required to store the answer. Reloading the handback screen does not restore the completed activity or the answer.

## Public Device Mode

`web/lib/tab-mode.ts` checks the tab's mode before loading any records at startup. The `pausepair.public` flag in `sessionStorage` distinguishes an active public session (`active`) from one awaiting the next user (`next`). Turning on the mode clears private drafts and records from memory. In public mode, the tab skips all reads and writes of existing personal records, including in response to storage events from other tabs. Once a two-person activity is accepted and completed, the screen goes directly to the next-user flow and skips the company question. **Next person** resets progress and keeps public mode on. Personal features and record loading resume only after the user confirms and the app verifies that the flag was removed.

When the app cannot read the tab state, it starts on a restricted screen. If setting the flag fails, it prompts the user to verify the mode because the restrictions may not survive a reload. Use a dedicated browser profile on a public device. Other tabs in the same profile and anyone who exits the mode may still be able to access existing records.

## Paper Cards

`web/app/paper-cards.tsx` receives only the language and back action. It uses `paperActivities` for two copies each of two shared activities, or `tableActivities` for one copy each of the one-minute and three-minute open table signs. The browser prints the sheets on A4. Paper cards never read check-in answers or records, and paper activities are excluded from the seven-day summary. The paper preview is unavailable during device handoff.

## Saving and Deleting Records

- A record is written to same-origin `localStorage` under `pausepair.records.v1` only when a user in personal mode chooses to save. The record includes the activity ID, timestamp, solo or pair participation, completion status, and optional mood, energy, and sleep. A completed two-person activity with an answer also stores `company: yes | no | unsure`. The field is optional, which keeps older v1 records and skipped answers compatible. Other optional fields are stored as null when left blank. The app does not collect a companion's response, name, or contact details.
- Records have no application-level encryption. Anyone who can open the same browser profile may be able to read them. Avoid saving on public devices. Clearing browser site data, ending a private browsing session, or changing the site address or port may remove records or make them inaccessible. There is no cross-device backup.
- The review covers seven days through today, using the device's local calendar. Averages include answered items only, leaving missing data blank. The company denominator includes only saved, completed two-person activities with an answer. The numerator is the count of **Yes** responses. Skipped answers are counted separately. Deleting one record or all records requires confirmation and removes the associated answers.
- `web/public/art/` provides five local SVGs. See the [Lucide license](https://lucide.dev/license) and the installed package's LICENSE for the icon source and licensing terms. The site uses no external fonts, chat service, or analytics SDK.

Adding accounts, remote sync, generative chat, or any outbound data transfer would require a fresh review of consent, retention, and access boundaries.
