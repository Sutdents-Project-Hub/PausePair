# PausePair

PausePair has been entered in the 2026–2027 NFTE World Series of Innovation. Finalist status and scores are unavailable.

## Who Would Use It?

A student has just left class and has a few minutes before the next one. They want to sit quietly with someone nearby, without having to answer “What's wrong?” An invitation to a brief, quiet activity gives both classmates a way to see what they'll do, how long it will take, and how to stop. This is a design scenario that still needs testing with students.

## Acceptance Criteria

| Situation | Observable behavior |
|---|---|
| A student isn't ready to log their mood | They can choose an activity directly. Sleep, name, and contact information are unnecessary. |
| A student has no partner lined up | An open table sign lets both people opt in by nodding or pointing. Either can leave, and the student can still take a solo break if nobody joins. |
| Students share one school device | **Public device mode** skips check-ins, saving, and review. After the break, **Next person** starts a fresh session. |
| A student wants to ask a classmate to sit for one minute | **Invite a classmate · 1 min** on **Today** opens the invitation and leaves any unsubmitted check-in answers out of the new activity. Returning from the preview restores focus to the original button. |
| Phones are unavailable between classes | Print one A4 sheet ahead of time and cut it into four standalone cards. Students can point to accept or pass without filling anything out. |
| A student only has a little time | Recommendations match the available time and solo or pair preference. **Activities** lets the student choose something else. |
| A student is about to hand over the device | The shared screen shows only invitation and activity information. **My moments** is out of reach from that screen. |
| Two classmates want something to do together | In **Find a shared color**, they spend three minutes taking turns pointing to colors and then looking for a match together. They can stay seated and skip conversation or physical contact. Either can stop and look on their own. |
| The other student is busy | They can pass without explaining. After getting the device back, the inviter can take a solo break. |
| The break ends | Either student can pause or leave early. In personal mode, the device goes back to its owner before the private screen opens. In public mode, the device goes to the next user. |
| A student wants to reflect on whether they felt someone was there with them | After both students agree and finish and the device goes back to its owner, the private wrap-up offers **Yes**, **No**, **Not sure**, or the option to skip. Public mode, declined invitations, solo breaks, and early exits skip the question. |
| A student wants to review recent breaks | Records exist only if the student explicitly saves them. The seven-day company summary uses answered, completed two-person breaks as the denominator and counts skipped answers separately. Each response reflects the owner's own experience. |
| A student uses a small screen, keyboard, or reduced-motion setting | Focus stays visible, buttons remain operable, the next step remains in view when the screen changes, and transitions leave input uninterrupted. |

## Public Device Mode Verification

On December 13, 2026, a Chromium test first saved personal-mode test data and then monitored reads and writes to local records. The test observed no record access while accepting an invitation, declining and taking a solo break, starting with **Next person**, reloading, or canceling the exit from public mode. The app read the original, unchanged records only after the tester confirmed the exit. Both the Traditional Chinese and English table signs printed to single-page A4 PDFs. This test did not cover physical printing, other browsers, school procedures, or how students feel about taking part.

## Product Boundaries

Students can use one shared device or paper cards for a two-person break. PausePair does not match strangers, push messages, or notify teachers. Users may pass along their own invitations. No API key, cloud account, or second device is required. The app provides no medical diagnosis, crisis monitoring, live counseling, or treatment.

The handoff screen reduces accidental exposure of private answers. Anyone with the unlocked device can still open another tab or inspect browser data. Use a dedicated browser profile on a shared device. Public device mode applies only to the current tab, and existing records may become visible after it is turned off.

## English edition checks (December 14, 2026)

Lint, type checking, all 26 unit tests and the static build passed. With the browser locale set to Traditional Chinese, a fresh Chrome session opened in English at viewport widths of 320 and 1440 pixels. Switching to Traditional Chinese worked at both widths without horizontal overflow. Reloading opened the English interface again. The language switch does not add a new saved preference.

At a 390-pixel viewport, Chrome exported the default classmate invitation cards in English on one A4 page. These checks cover browser output only. Physical printing and participant outcomes remain unverified.
