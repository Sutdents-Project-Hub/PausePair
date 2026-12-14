<p align="center">
  <img src="docs/logo.png" width="234" alt="PausePair · A Moment Together">
</p>

# PausePair

**Invite a classmate to take a break without having to explain how you feel.**

[Read the two-page brief (PDF)](docs/brief.pdf) · [繁體中文家長導讀](docs/family.zh-TW.md)

Registered for the **NFTE World Series of Innovation 2026–2027 · Impact League**<br>
MetLife Foundation Good Health and Well-Being Challenge · SDG 3 Good Health and Well-Being

## “Want to sit together for a minute? We don’t have to talk.”

One student wants company but is unsure how to ask. Another needs a quiet moment alone and worries that saying no might hurt a friend. PausePair gives both students a choice.

1. **Offer a short break.** Choose “Invite a classmate · 1 min” and show the invitation. Skip the private check-in entirely if you like.
2. **Let the other person decide.** They can accept or decline without giving a reason. Either person can stop at any time.
3. **Make room for a no.** After a decline, the classmate hands back the device. The person who asked can still take a break alone.

With three minutes, students can take turns pointing to a color and spotting something nearby that matches. Where phones stay in lockers, printed invitation cards and open-table signs let students join on their own terms.

> **For families** · If you needed time alone today, what would you like a friend to say after you decline?

### What can a classmate see?

The invitation leaves out personal answers. In personal mode, saving is optional and off by default. Saved reflections stay in the current browser for a seven-day review. The hand-back screen does not verify identity. On a shared device, turn on **Public device mode** first to disable record access, saving and review.

PausePair supports everyday companionship. It does not diagnose health conditions or replace professional counseling.

## Explore the project

The working prototype runs locally and has no public deployment. It opens in English on first use and supports Traditional Chinese. The proposed pilot has not yet been conducted.

[Research and pilot design](docs/competition.md) · [Features and verification](docs/project-overview.md) · [Offline brief (download and open in a browser)](docs/brief.html)

<details>
<summary>Run the prototype and check the code</summary>

Use Node.js 24 and pnpm 11.16.0. The Next.js app requires no API keys or environment variables. From the repository root, run

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:4313>. To verify the app, stop the development server and run the following from `web/`. The build writes the static site to `web/out/`.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

[Web guide](web/README.md) · [Architecture](docs/architecture.md) · [Project profile](docs/project-profile.md) · [Contribution rules](AGENTS.md)

</details>
