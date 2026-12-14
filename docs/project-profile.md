# Student Project Profile

## Project Details

- **Project name** — PausePair
- **Repository name** — `PausePair`
- **Project slug** — `pausepair`
- **Local Docker Compose project** — `pausepair`
- **Stage** — `competition`
- **Competition status** — PausePair has been entered in the 2026–2027 NFTE World Series of Innovation. Finalist status and scores are unavailable.
- **Product type** — `web`
- **Bootstrap mode** — `scaffold`
- **Current implementation** — The standalone `web/` component contains a working static site with printable cards. Bootstrap mode describes the initial project structure.
- **Deployment** — `none`
- **Team collaboration** — `false`
- **Technology policy** — Use the company baseline when no technology is specified.
- **Structure exception** — None. The project uses the standard component root.

## Summary

PausePair helps students who find it hard to reach out between classes check in with themselves on their own device, take a short break alone, or invite a classmate to join. Students choose what to share.

## Component

- `web`: path=`web`, kind=`web`, framework=`Next.js`, package_manager=`pnpm`, quality=lint, typecheck, test, build, technology_source=`specified`

## Features

- Bilingual mood and sleep check-ins.
- Solo and two-person activities for breaks between classes.
- A one-minute invitation, bilingual paper invitation cards and open table signs, public device mode, and a private activity review.
- An optional question about feeling accompanied after a completed two-person activity, available to the device owner after handback. Users can review the answer locally if they choose to save it.

## Project Constraints

- Users choose whether to save personal records, which stay on the device. The app has no sign-in, diagnosis, or automatic outbound transmission.

## Design Concerns

- Minimize self-reported data from adolescents, protect private screens during device handoff, and keep participation voluntary. See the [data boundaries](architecture.md).

## Assumptions

- Students can share one device or get paper cards ahead of time. A student without a partner can use an open table sign in a suitable public area on campus with staff nearby. If nobody joins, the student can take a solo break.

## Open Questions

- A school rollout would first need to verify whether students want to use PausePair, what the school permits students to do with phones, and how the school could support a pilot. No school has committed to participate.
