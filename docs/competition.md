# PausePair | NFTE Competition Research and Demo

PausePair has been entered in the 2026–2027 NFTE World Series of Innovation (WSI) Impact League. Finalist status, judges' scores, and results from any pilot with students are unavailable. This document records the research, demo, and season rules as checked on December 13, 2026.

**Two-page brief** · [Print PDF](brief.pdf) · [Download the HTML file for offline reading](brief.html). Page 1 covers the need and the design. Page 2 covers the proposed pilot, cost estimates, and a student exercise.

## What Should the Judges Remember?

**A student has one minute and wants to ask a classmate to sit with them without first having to explain how they feel.** The classmate needs a way to pass gracefully, too. PausePair gives them a short invitation with a clear time limit, an option to join quietly, and a simple way to decline. They can share one device or use a paper card. A solo activity is available even if nobody joins.

The [MetLife Foundation Good Health and Well-Being Challenge](https://innovation.nfte.com/impact-challenges/metlife-foundation-good-health-and-well-being-challenge/) addresses SDG 3 and asks how shared activities can strengthen connections and reduce isolation. The goal is to make it easier to start one voluntary peer interaction. Mood, sleep, and the seven-day review are private and optional. Students can invite someone without filling them out.

## When Does Sitting Together Feel Like Company?

A [2024 UK qualitative study](https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2024.1462189/full) held 13 arts-based focus groups in London, Manchester, and South Yorkshire with 74 participants ages 8–18. Some valued doing something together, while others just wanted friends nearby. Being made to spend time together could make someone feel worse. The findings support offering different ways to spend time together. Preferences among Taiwanese junior high students and the effectiveness of this card remain untested.

- **Quiet company.** With just one minute between classes, two students sit beside each other and look wherever they want without explaining how they feel. If the classmate passes, the inviter has something to do next, and the classmate is free to leave without having to comfort them.
- **A shared activity.** If both students want to spend three minutes finding colors, the first points to an object and the second finds something in the same color. Then they swap roles and choose a color to look for together. They can nod to finish even if they find nothing. If identifying colors is difficult, they can choose **Quiet company**.
- **An answer belongs to one person.** The device owner can answer the optional company question only after their classmate accepts, they finish the activity, and they get the device back. Skipped answers stay blank. Public device mode keeps no records. Personal mode requires a deliberate save. If the latest saved, answered two-person break in the past seven days was marked **Yes**, the same activity can rank first next time if the user still wants a partner and has enough time. Only the device owner sees the reason.
- **Count answers about how it felt.** If a user saves four completed two-person activities in the last seven days, answering **Yes**, **No**, and **Not sure** once each and skipping once, [the review logic](../web/lib/core.ts) shows three answers, one **Yes**, and one skipped response. This is a software verification example. Older records missing the field are also counted as skipped. The answer reflects only the device owner's experience.

## What the Design Needs to Test

### Can a Classmate Get Back to Their Comic Without Explaining?

The [Child Welfare League Foundation's 2026 survey of academic stress among Taiwanese junior high students, section 2, item 3](https://www.children.org.tw/publication_research/research_report/3047) collected 2,021 valid online responses in November and December 2025. Of those respondents, 24.6% said they spoke to nobody when upset or facing a problem. Public schools recruited through announcements and private schools used purposive sampling. The result cannot be generalized to all of Taiwan or subtracted from the loneliness estimate in the evidence table below. Some students may choose to keep things to themselves. Silence is an unsuitable basis for deciding whom to help.

In the Buddy Bench study by [Griffin et al. (2017), pp. 29–35](https://files.eric.ed.gov/fulltext/EJ1156319.pdf#page=3), students had already received instruction on how to decline and how to walk away after someone declined. On one U.S. elementary school playground serving grades four through six, the average number of students observed alone fell from 3.47 to 2.76, a difference of 0.71 students between the two periods. The study included other instructional activities, and some students reported teasing. Seeing a student sitting alone tells us little about whether they chose the time alone or felt excluded. Neither the number of students sitting alone nor the number of accepted invitations serves as PausePair's success criterion.

**Use one card to check how both people make a choice.** After a quiz, one student wants to sit quietly for a minute and another wants to finish a comic. The first student shows the card privately. The classmate points to **I’ll pass this time**. The inviter says thanks, puts the card away, and notices three shapes on their own. The classmate is free to leave without explaining or staying. The card cannot prevent someone from asking again. If an audience makes passing harder, remove the public display first.

**Proposed card walkthrough with eight volunteers.** Each person gets a one-minute card and practices declining, then decides whether to sit with someone for a minute. Ask anonymously whether they could decline without explaining and whether the other person kept asking. Ask only those who chose to sit together whether they felt someone was there with them during that minute. For each question, report how many participants it applied to, how many answered, and how many skipped it. Tally and shred the slips the same day. Keep responses unpaired and retain no mood data.

## What Will the Judges See?

The [2026 judges' rubric](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Judges_Rubric_2026_ENG.pdf), [offline entry form](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Entry_Form_2026_ENG.pdf), and [competitor guide, pp. 7–10](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Competitor_Guide_ENG_2026.pdf#page=7) score each criterion from 1 to 5. The solution question in Part III covers Ideate, Marketing & Competitive Advantage, and Innovation & Feasibility, which together account for **50%**.

| Criterion and Weight | Entry Section and What Earns a High Score | What PausePair Has | Open Questions |
|---|---|---|---|
| Ideate · 25% | Start of Part III. Explain an original approach that addresses the need and how it works. | Offer an invitation in person, accept or pass, follow a three-step activity or take a solo break, then hand back the device. The cards offer the same choices. | A demo that concentrates on mood tracking, timers, and charts can obscure the classmate's role. Observe whether both students want to respond when taking turns pointing to colors. Quiet company may work better for some students. |
| Empathize & Define · 20% | Two questions in Part II. Identify the specific users, root cause, and consequences. | Focus first on Taiwanese junior high students who have a classmate they would like to invite during a short break but worry they would have to explain how they feel. The invited classmate is the other user. | Loneliness prevalence says little about barriers to asking for company. Overseas research can support a hypothesis. Some students have nobody suitable to ask, and a card cannot promise a friendship. |
| Marketing & Competitive Advantage · 15% | Name in Part I and the end of Part III. Use a memorable name and explain how this approach differs from alternatives. | “Pause” is a short break and “Pair” means two people taking it together. Students can point to a card without disclosing how they feel or adding one another as friends. | A spoken invitation is already free. Explain where the card makes communication easier and acknowledge that some classmates can ask more quickly out loud. |
| Innovation & Feasibility · 10% | Operating details in Part III. Show a credible innovation and a realistic implementation. | One device is enough. If phones are unavailable, use four invitations per sheet or two table signs per sheet. Students can join without talking, touching, or giving their names. | Can students understand the card? Could taking one draw unwanted attention? Device handback has no identity verification. Claims of being a world first or of absolute confidentiality would exceed the evidence. |
| Challenge & SDG Alignment · 10% | Challenge selection in Part I and explanation in Part III. Answer the sponsor's question directly. | A time-limited shared activity with an open exit addresses community connection and barriers to participation. | Feature counts and mood scores cannot establish social connection. |
| Implementation & Sustainability · 10% | Part IV. Identify the type of support and explain how it could sustain or grow the project. | Propose support from a school or education system. A counseling office reviews wording, a student club makes cards available and reprints them, and the school manages the static site. | Confirm staffing, school rules, a print budget, and handover between student leaders. PausePair has no school commitment or price quote. |
| Reflection & Impact · 10% | Part V. Describe what the student actually learned and a specific next question. | Examine how phone restrictions shaped the design or whether making it easy to decline reduces pressure. Keep evidence from before and after revisions. | Students should describe their own decisions, disagreements, and unanswered questions. Automated tests cannot substitute for interviews or student reflection. |

## How Far Does the Evidence Go?

| Primary Source | Design Relevance | Limits |
|---|---|---|
| [Taiwan Health Promotion Administration's 2023 survey, table 4.5.11, p. 1](https://crc.sfaa.gov.tw/Uploadfile/Statiscs/80_20250915150011_3703645.pdf#page=1) | In a completed sample of 20,264 Taiwanese junior high students, the weighted percentage who reported often or always feeling lonely in the past 12 months was 9.9%. | Multiplying the weighted percentage by the sample size would not give an exact headcount. The survey did not ask whether students would use PausePair. |
| [Qualitative study of UK Childline conversations with adolescents](https://journals.sagepub.com/doi/full/10.1177/07435584221111121) | The study analyzed 67 anonymous online counseling conversations from April–May 2018 and found that some adolescents hid negative feelings from friends. The invitation therefore mentions only the time and activity. | These were conversations with young people who had chosen to seek help. They cannot establish how Taiwanese students usually behave or whether the paper card works. |
| [Taipei Municipal Minquan Junior High School's mobile device rules, pp. 2–3](https://www.mqjh.tp.edu.tw/uploads/1768987844111nyhXpyJY.pdf#page=2) | This school has a procedure for collecting and storing phones. PausePair added cards that can be printed ahead of time and used between classes. | This is an example from one school. The school has made no commitment to collaborate. |
| [WHO Commission on Social Connection](https://www.who.int/groups/commission-on-social-connection) | Provides international context for social connection. | Differences in age groups, wording, and timing prevent direct comparisons with Taiwan's figures. |

### Alternatives and Trade-offs

| Alternative | Existing Advantage | Where PausePair Fits |
|---|---|---|
| Ask out loud, “Want to sit with me for a minute?” | Fastest option and needs no tools. | The card offers both students words to use if inviting or declining feels awkward. For close friends, asking out loud may be enough. |
| [Waterville's Buddy Bench](https://www.anthonywayneschools.org/WatervilleCounseling) | Gives students a familiar place to signal that they want to join an activity. | A card lets someone ask privately. An open table sign also makes interest visible and adds a time limit, explicit agreement, and exit instructions. A public setup still carries a risk of labeling students. |
| [How We Feel](https://apps.apple.com/ca/app/how-we-feel/id1562706384) | Helps users identify feelings and see their own patterns. | PausePair keeps the invitation separate from the private log so students can take part even if they skip every question. |
| [Finch Good Vibes](https://help.finchcare.com/hc/en-us/articles/37780369483533-Sending-Good-Vibes) | Friends already connected in the app can send encouragement. | Classmates who are already nearby can hand over a device or paper card and start a shared activity without building a friend list. |

[Last season's NFTE results](https://innovation.nfte.com/results/) list SpinaFlex as the MetLife challenge winner and include its demo video. The video can show how to communicate who uses a product, when, and how. The winners list provides no basis for assuming judge preferences or applying a previous season's rubric.

PausePair is an independently developed prototype. PsyGuard AI informed the design of its personal check-in and review.

## Demo Walkthrough

1. In a clean browser profile, open **Today**, select **Invite a classmate · 1 min**, then **Show card / hand over**. First demonstrate **I’ll pass this time**. Hand back the device and choose **I’m the owner. Start a solo break** to show that both students still have a choice.
2. Repeat the invitation, choose **Yes, let’s pause**, demonstrate the quiet break, then choose **Finish my break**. Hand back the device so the owner can select **I’m the owner. Return to my space**. To show the privacy boundary, start a two-person activity from a personal check-in with test values. Confirm that no private answers appear on the invitation, and let the owner decide whether to choose **Save this break locally** after the break. Clear the test record and leave it out of any impact analysis.
3. Return to **Today**, open **Paper cards & open table signs**, choose **Classmate invitation**, and show just one card. Can someone tell how long the break takes, how to decline, and what to do next from that one card? Show how it works when the school is holding students' phones.
4. When there is no one to invite directly, print **Open table signs**. Demonstrate one at a school-approved public table with staff nearby. One student waits at the table. Another can nod or point to an option, and the activity starts only when both agree. Also show the solo break and putting the sign away if nobody joins. A sign does not guarantee a partner.
5. In a dedicated browser profile, go to **Public device mode** and select **Turn on public device mode**. Finish one break and choose **Next person**. Show that it skips the check-in, offers no save action, and hides the previous user's review. The person holding the device can confirm turning off public mode without identity verification.

## How Could a School Get Started?

Choose a public area where students can take cards freely without attracting a mental-health label, such as a general activity area in the library. Avoid asking teachers to identify “lonely students,” logging who takes cards, or using acceptance rates as a performance measure. Preview the cards on a school-approved computer, then print the Traditional Chinese or English version. Each student can use one card on its own. Offer the website when device use is allowed.

1. **Before starting.** The school checks the venue and phone rules, the student club reviews the wording, and the counseling office checks how the cards describe declining, leaving, and getting help. Confirm whether an existing printer and school-hosted static web space are available.
2. **Ongoing upkeep.** Assign a student club lead to check and reprint cards and keep the bilingual source files and versions. At the semester handover, incoming club leaders and a teacher review them. Students use the cards for free, and the project does not sell data. Printed cards can still be used if the site goes offline.
3. **Cost estimate.** For the initial pilot, print only Traditional Chinese invitation sheets. Each printed A4 side yields two one-minute cards and two three-minute cards. Four sides provide eight one-minute cards, with eight three-minute cards left for later. At an assumed NT$2 per printed side including paper, the total is NT$8, or NT$1 per participant. Allow 30 minutes to prepare materials, plus teacher review and supervision time. Prices have yet to be quoted.
4. **Deciding whether to expand.** Stop if anyone is pressured or teased, and refer the issue to the school. Revise the instructions for putting away the card if someone keeps asking. The safety criterion is that all eight participants can decline without anyone asking again. Collect separate responses from those who chose to sit together. **Yes**, **No**, and **Not sure** all count in the denominator. Count skipped responses separately. Consider repeating the pilot with another class only if both criteria are met: at least four people answer the company question, at least three-quarters of those answering say **Yes**, and the safety criterion passes. Pause if anyone skips the safety questions, nobody sits together, or too few people respond. Leave participation and answers voluntary. If the safety criterion passes but the company threshold is missed, try **Find a shared color** with a small group next time. These thresholds guide whether to try again. Keep the two classmates' responses unpaired and avoid treating them as independent samples for statistical inference. This pilot cannot establish that loneliness went down.

### What Has Been Checked?

Chromium showed the one-minute paper card's solo instructions and the electronic invitation's handback prompt after a decline. The card gives students a way to pass without a phone. A school pilot would still need to observe whether students keep asking or whether bystanders create pressure.

| Question | How to Check | Evidence Boundary |
|---|---|---|
| Can the device hide check-in answers, handle acceptance or a decline, and handle a reload? | Automate interactions and inspect screens and local storage. See [Web verification](../web/README.md). | This verifies the tested software behavior. Handback provides no identity verification. |
| Can students use the cards without a phone? | Check whether each cut-out card has complete instructions and choices, and inspect the black-and-white version. | A PDF layout check cannot establish physical print quality or whether students understand the card. |
| Can students invite someone quickly and tell what the other person will see? | A future pilot could record the median number of seconds from the home screen to showing the invitation, how many do not finish, and how many correctly identify the shared information out of all participants tested. | Use test scenarios and collect no real mood data. Automation timings do not establish how fast students can complete the task. |
| Does the card make it easier to say “I’ll pass this time”? | If a pilot is possible, compare a spoken invitation and the card in the same scenario, alternating the order. Volunteers can skip questions or leave. | Count how many participants find the decline and solo options on their own out of those who try, and ask separately about pressure. This comparison has yet to be run. |
| Does it reduce loneliness? | This would require a suitable study design, consent procedures, and longer follow-up. | Seven-day mood changes, card distribution, and download counts cannot establish that effect. The project makes no therapeutic or causal claim. |

## 2026–2027 Submission Rules (Historical Reference)

The season's preliminary round used written online responses. The form has five parts with eight questions, plus team information. [Online entry portal](https://wsi.awardsplatform.com/) · [Official offline entry form](https://innovation.nfte.com/wp-content/uploads/2026/09/Impact_League_Entry_Form_2026_ENG.pdf)

| Part | What to Submit |
|---|---|
| I | 1. Project name. 2. Selected challenge. |
| II | 3. Who faces the problem and what it is. 4. Its root cause and impact. |
| III | 5. How the solution works, addresses the challenge, and differs from existing approaches. |
| IV | 6. The type of organization that could provide support. 7. How to obtain that support and sustain the project. |
| V | 8. What the student learned and what they want to investigate next. |

Under that season's rules, an image was optional and unscored in the preliminary round. The top ten entries per challenge also submit a one-minute pitch video. Judges in the next round consider the original proposal and the video together. A proposed image would show the invitation, the accept and decline choices, and how the paper card works. Screenshots use fictional data.

### Eligibility and Disclosure

- Impact League was open to ages 13–24, in teams of one to four, with one entry per team per challenge. A parent or legal guardian must read and consent on behalf of a participant under 18. Entries must be original and never previously submitted to WSI. Check usage rights for materials and consent from anyone who appears. [Participation agreement](https://innovation.nfte.com/participation-agreement/)
- Supported response languages included English, Spanish, Simplified Chinese, Arabic, and Hindi. The preliminary round uses written responses. Judges can see team names and optional images. Screenshots use practice data without personal information. [Community implementation guide, pp. 6–9](https://innovation.nfte.com/wp-content/uploads/2026/09/WSI_Community_Implementation_Guide_ENG_2026.pdf#page=6)
- Page 3 of the competitor guide says one account can manage multiple entries, while the FAQ on page 11 says each entry needs a different email address. The portal's actual behavior, word limits after signing in, attachment sizes, image requirements, and finalist video specifications remain unverified.
- NFTE requires accurate disclosure of tools used, their purpose, and the extent of their use. Submissions must meet the competition's student originality requirements. [NFTE AI usage guide, p. 11](https://innovation.nfte.com/wp-content/uploads/2025/07/NFTE-Artificial-Intelligence-AI-Usage-Guide-1.pdf#page=11)

## Handoff to Next Year's Student Team

Each semester, allow 15 minutes for the counseling office to review the wording about leaving an activity, 15 minutes for the student club to reprint cards and hand over duties, and 30 minutes for the computing club to rebuild the static site and spot-check device handback and public mode. In a clean test browser, decline one invitation and accept another. Close and reopen the browser and confirm that public mode shows no private answers. If the check fails, suspend the shared website and use paper cards until the issue is fixed. Do not export students' private reviews to assess the club.

The first eight-person pilot uses four printed sides. If it passes, repeat it in another class at the same scale. Fresh one-minute cards for both pilots would require eight printed sides at a total estimated cost of NT$16, which could come from the student club's photocopy allowance. With 30 minutes of prep for each pilot and one hour for the handover above, the estimate is about two hours of extracurricular work, plus supervision. Use a table sign only if someone is responsible for it and students are free to leave the area. All costs, roles, and time estimates are subject to school confirmation.

## Student Exercise and Reflection

Take turns playing the inviter and the classmate they ask. Compare handing over the card privately with asking out loud. Then imagine other classmates are watching. How many words does it take to decline or end the break? What can bystanders see? Rewrite one line yourself and try it again. This exercise can check the steps. How other students would feel remains unknown.

Record what you expected, what you actually saw, what you kept or changed, and the next question you want to test. Part V of the season's written proposal focuses on the student's own experience.
