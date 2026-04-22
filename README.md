# Zeroport Cyber Calendar

**The open-source cybersecurity event and incident reference — community-maintained, Zeroport-reviewed.**

Live at: [zeroport-cyber-calendar.netlify.app](https://zeroport-cyber-calendar.netlify.app/)

---

## What is this?

A searchable, filterable calendar of:
- **134 confirmed 2026 cybersecurity conferences, summits, trainings, and hacker events** — worldwide
- **166 historical cyber incidents from 2000 to 2024** — ransomware, data breaches, espionage, OT attacks, and more

Built as a free resource for the security community. No paywalls, no logins, no tracking.

---

## How to contribute

All contributions go through GitHub review before appearing on the live site. Nothing publishes without approval.

### Option 1 — Submit via the site

Go to [zeroport-cyber-calendar.netlify.app/submit.html](https://zeroport-cyber-calendar.netlify.app/submit.html) and use the submission form. It will open a pre-filled GitHub Issue for you.

### Option 2 — Open an Issue directly

Use one of the issue templates:
- [Suggest a cybersecurity event](../../issues/new?template=suggest-event.md)
- [Suggest a historical incident](../../issues/new?template=suggest-incident.md)

### Option 3 — Submit a Pull Request

Edit `data/events.json` or `data/incidents.json` directly and open a PR. Follow the PR template. JSON must be valid and all facts must have verifiable sources.

---

## Data structure

### events.json

```json
{
  "id": 1,
  "title": "Black Hat USA 2026",
  "dates": "Aug 1-6, 2026",
  "month": 8,
  "day": 1,
  "location": "Las Vegas, USA",
  "url": "https://blackhat.com",
  "category": "hacker-conference",
  "region": "North America",
  "description": "..."
}
```

### incidents.json

```json
{
  "id": 1,
  "title": "NotPetya",
  "month": 6,
  "day": 27,
  "year": 2017,
  "category": "ransomware",
  "severity": "critical",
  "description": "...",
  "impact": "Global",
  "tags": ["ransomware", "ukraine", "supply-chain"],
  "source": "https://..."
}
```

**Valid event categories:** `conference`, `hacker-conference`, `training`, `summit`, `expo`, `ctf`, `webinar`, `workshop`

**Valid incident categories:** `ransomware`, `data-breach`, `malware`, `ddos`, `supply-chain`, `espionage`, `ot-ics`, `zero-day`, `phishing`, `other`

**Valid severity values:** `critical`, `high`, `medium`, `info`

**Valid regions:** `Global`, `North America`, `Europe`, `Asia-Pacific`, `Middle East`, `Africa`, `Latin America`, `Online`

---

## Review policy

- Every submission is reviewed by the Zeroport team
- Events must be confirmed (not cancelled or tentative) for 2026
- Incidents must have a verifiable public source (Wikipedia, official advisory, news article)
- Approved contributions are merged and deployed within a few business days
- We reserve the right to edit submissions for consistency before merging

---

## Tech stack

- Vanilla HTML, CSS, JavaScript — no framework, no build step
- Data in plain JSON files
- Hosted on Netlify (free tier)
- Comments via [Giscus](https://giscus.app) (GitHub Discussions)
- Forms via Netlify Forms + GitHub Issues

---

## About Zeroport

Zeroport builds hardware-enforced remote access for OT environments and critical infrastructure. No IP dependency. No network path. Pixels out, keyboard in.

[zeroport.com](https://zeroport.com) — [Book a demo](https://zeroport.com/demo)

---

## License

Data (`data/`) is released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code is MIT.
