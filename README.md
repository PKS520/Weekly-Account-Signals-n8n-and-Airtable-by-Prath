# Weekly Target Account Signals

> **Status: in testing. Not yet run inside n8n since the latest fixes. Do not use with real customers.**

A free n8n workflow for a small business with a list of target firms and no time to watch them. Each week it picks up to ten that have a reason to be contacted now, with a draft note for each.

The demo business is Stonebridge Secure IT, an invented managed IT firm in the Thames Valley. All firms and signals are made up.

## How it works

```mermaid
flowchart TD
  A[Weekly timer] --> B[Load targets, signals and opt outs]
  B --> C[Match signals and remove repeats]
  C --> D[Keep the last 90 days]
  D --> E[Score each firm]
  E --> F[Top ten with draft notes in Airtable]
  F --> G[A person reviews and sends]
```

Gemini scores each firm. If it is off, down or cites a signal that does not exist, a simple rule score is used instead. Nothing is sent to the firms.

## What you need

n8n, Airtable and a Google Gemini API key.

## Set it up

1. Create the Airtable base using `airtable_schema.md` and import the four files in `sample-tables` into the matching tables. Change the signal dates to recent ones, as anything older than 90 days is ignored.
2. Import `workflow/s04-weekly-signals.json` into n8n.
3. Replace `YOUR_AIRTABLE_BASE_ID` in every Airtable step.
4. Create your own credentials in n8n: Airtable, Gemini, and a Header Auth called `S04 webhook key` for the two web addresses.
5. Run it once by hand and check the Top ten table.

## What has been tested

| Check | How | Result |
|---|---|---|
| 20 planned cases | A separate copy of the logic, outside n8n, 15 December 2026 | 20 of 20 passed |
| This workflow's code steps: AI on, off, unreliable and unavailable, plus opt outs | Run on their own with stand in data, 17 December 2026 | Passed |
| Whole workflow in n8n with real accounts | Not yet run | Not tested |

## Not built yet

1. The Scores and Weekly runs tables are not filled in.
2. No email is sent. A summary is written to the Message log table.
3. Signals are typed or imported by you. Nothing collects them from the web.

## About

Designed by Prathamesh Kamat Satoskar, built with AI coding tools. MIT licence, no warranty.
