# NYC and Long Island Latin Dance Events (open data)

Upcoming salsa and bachata socials, classes, workshops, live-music nights and congresses across New York City and Long Island, from the NY Latin Dance Directory (https://dance-directory.com). Refreshed from the live public feeds; this card describes the files as published on 2026-12-23.

**License:** Creative Commons Attribution 4.0 International (CC BY 4.0).
**Attribution:** "NY Latin Dance Directory (https://dance-directory.com)".

## Files

| File | Source feed | What it is |
|---|---|---|
| `upcoming.json` | https://dance-directory.com/data/upcoming.json | Every upcoming event: name, page URL, start and end (ISO 8601, UTC), dance style, event type, skill level, venue name, borough or area, street address, stated price, performer, ticket URL, organizer source URL. |
| `venues.json` | https://dance-directory.com/data/venues.json | Venues with an upcoming date: name, page URL, borough, neighborhood, address, venue type, website, latitude and longitude, count of upcoming dates. |
| `scene-report.csv` | https://dance-directory.com/data/scene-report.csv | Counts and shares by area, dance style and format, with the New York date they describe. |

A calendar of the same events is at https://dance-directory.com/calendar.ics.

## How the data is made

Listings come from organizers' and venues' own pages and posts (checked daily). They are checked before they go live and read again daily. A date, time, price or venue is published only if the organizer stated it:

- `price` is `null` when the organizer did not state one. It is never estimated.
- `"Free"` means the organizer said it is free.
- A class price of $60 or more may be a full course or a month of classes, not a single class.
- Times are stored in UTC. Convert to America/New_York for local time.

## Snapshot on 2026-12-23

254 upcoming dates at 48 venues. By area: Manhattan 105, Queens 48, Long Island 35, Staten Island 29, Bronx 20, Brooklyn 17. By dance: salsa 173, bachata 56, both 25. By format: 157 classes and workshops, 86 socials, 9 live-music nights, 2 congress listings. Stated prices: 153 listings (23 free, median paid cover $15, median drop-in class $24).

## Known gaps

- Coverage is densest in the next three weeks; dates further out are listed only once organizers announce them.
- Recurring nights can be projected from a weekly series before the organizer posts that specific date.
- Area is the organizer-stated borough or region; "Long Island" covers Nassau and Suffolk.
- No personal data: the feeds carry no attendee, subscriber or account information.

## Citation

NY Latin Dance Directory (2026). *NYC and Long Island Latin Dance Events* [Data set]. https://dance-directory.com/scene-report. CC BY 4.0.
