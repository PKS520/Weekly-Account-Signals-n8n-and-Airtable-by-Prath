# Airtable Schema: S04 Stonebridge signals demo

Base name: `S04 Stonebridge signals demo`
Airtable Free Plan limit check: 1,000 records per base (see 300-firm scale test in `TEST_REPORT.md`).

## 1. `Targets`
| Field | Type | Notes | Example |
|---|---|---|---|
| `firm_id` | Single line text | Unique ID (`SB-001`..`SB-060`) | `SB-001` |
| `firm` | Single line text | Company name | `Alderwood Precision Ltd` |
| `size` | Number (Integer) | Staff count (20 to 200) | `65` |
| `sector` | Single select | Industry sector | `Manufacturing` |
| `town` | Single line text | Thames Valley town | `Reading` |
| `contact_role` | Single line text | Target decision maker role | `Operations Director` |
| `opt_out` | Checkbox | `true` if opted out | `false` |
| `notes` | Long text | Optional context | `20-200 staff band` |

## 2. `Signals`
| Field | Type | Notes | Example |
|---|---|---|---|
| `signal_id` | Single line text | Unique ID | `SIG-001` |
| `firm_id` | Single line text | Optional exact match ID | `SB-001` |
| `firm_name_raw` | Single line text | Name as it appeared in source | `Alderwood Precision Ltd` |
| `town_hint` | Single line text | Optional town from signal | `Reading` |
| `type` | Single select | `IT job advert`, `Office move`, `Leadership change`, `Funding news` | `IT job advert` |
| `date` | Date | YYYY-MM-DD | `2026-12-01` |
| `source_name` | Single line text | Stand-in source name | `Thames Valley Jobs Board` |
| `source_url` | URL | Dummy link on `example.com` | `https://example.com/signals/sig-001` |
| `text` | Long text | Short signal summary | `Advertising for an IT Systems Administrator to replace outgoing contractor.` |
| `content_hash` | Single line text | Normalized hash for deduplication | `alderwoodprecision|itjobadvert|2026-12-01|...` |

## 3. `Weekly runs`
| Field | Type | Notes | Example |
|---|---|---|---|
| `run_id` | Single line text | Timestamp-based run ID | `RUN-20261215-01` |
| `run_date` | Date | YYYY-MM-DD | `2026-12-15` |
| `status` | Single select | `Running`, `Completed`, `Completed with fallback`, `No signals`, `Error` | `Completed` |
| `targets_checked` | Number | Non-opted-out targets | `58` |
| `signals_loaded` | Number | Raw signals read | `24` |
| `signals_matched` | Number | Signals matched cleanly | `18` |
| `signals_fresh` | Number | Signals within `freshness_days` | `15` |
| `firms_scored` | Number | Firms with >=1 fresh signal | `12` |
| `top_ten_count` | Number | Rows written to `Top ten` (0..10) | `10` |
| `ai_mode` | Single select | `Gemini`, `Rule fallback` | `Gemini` |
| `duration_ms` | Number | Execution time in ms | `1420` |
| `notes` | Long text | Warnings, unsure matches, errors | `2 unsure matches excluded` |

## 4. `Scores`
| Field | Type | Notes | Example |
|---|---|---|---|
| `score_id` | Single line text | `run_id + "_" + firm_id` | `RUN-20261215-01_SB-001` |
| `run_id` | Single line text | Links to `Weekly runs` | `RUN-20261215-01` |
| `firm_id` | Single line text | Links to `Targets` | `SB-001` |
| `firm` | Single line text | Firm name | `Alderwood Precision Ltd` |
| `score` | Number (Integer) | 0 to 100 | `82` |
| `reasons` | Long text | Up to 3 plain reasons | `1. Hiring IT Systems Administrator (14 days old).` |
| `evidence_signal_ids` | Single line text | Comma-separated real `signal_id`s | `SIG-001, SIG-009` |
| `confidence` | Single select | `High`, `Medium`, `Low` | `High` |
| `scoring_method` | Single select | `Gemini`, `Rule fallback` | `Gemini` |
| `max_signal_age_days` | Number | Age of newest relied-on signal | `14` |
| `match_status` | Single select | `Matched`, `Unsure match` | `Matched` |

## 5. `Top ten`
| Field | Type | Notes | Example |
|---|---|---|---|
| `run_id` | Single line text | Links to `Weekly runs` | `RUN-20261215-01` |
| `rank` | Number (Integer) | 1 to 10 | `1` |
| `firm_id` | Single line text | Links to `Targets` | `SB-001` |
| `firm` | Single line text | Firm name | `Alderwood Precision Ltd` |
| `score` | Number (Integer) | Score from `Scores` | `82` |
| `why_now` | Long text | Summary of reasons + signal ages | `Hiring IT Systems Administrator (14d ago) and expanding Reading office (21d ago).` |
| `draft_note` | Long text | Short UK English note for Mark to review | `Hello, I noticed Alderwood Precision is recruiting for an IT Systems Administrator...` |
| `evidence_signal_ids` | Single line text | Signal IDs cited | `SIG-001, SIG-009` |
| `max_signal_age_days` | Number | Age in days | `14` |
| `status` | Single select | `Draft`, `Approved by Mark`, `Sent by Mark`, `Rejected` | `Draft` |
| `rejection_reason` | Long text | Filled by Mark if rejected | `` |

## 6. `Opt out list`
| Field | Type | Notes | Example |
|---|---|---|---|
| `firm_id` | Single line text | Links to `Targets` | `SB-015` |
| `firm` | Single line text | Firm name | `Chiltern Care Supplies Ltd` |
| `reason` | Single line text | Why opted out | `Asked not to be contacted` |
| `opted_out_date` | Date | YYYY-MM-DD | `2026-11-10` |
| `added_by` | Single line text | Person who logged it | `Mark` |

## 7. `Activities`
| Field | Type | Notes | Example |
|---|---|---|---|
| `activity_id` | Single line text | Unique ID | `ACT-001` |
| `run_id` | Single line text | Run ID | `RUN-20261215-01` |
| `timestamp` | Single line text | ISO timestamp | `2026-12-15T09:00:00Z` |
| `module` | Single line text | Module A..G | `Module B` |
| `firm_id` | Single line text | Firm ID if applicable | `SB-022` |
| `action` | Single line text | Short action label | `Unsure match skipped` |
| `detail` | Long text | Explanation | `Signal SIG-014 matched two firms named Oakridge Logistics.` |
| `status` | Single select | `OK`, `Skipped`, `Warning`, `Error` | `Warning` |

## 8. `Settings`
| Field | Type | Notes | Example |
|---|---|---|---|
| `key` | Single line text | Setting key | `freshness_days` |
| `value` | Single line text | Setting value | `90` |
| `description` | Single line text | Plain explanation | `Ignore signals older than this many days.` |

Default rows:
- `freshness_days` = `90`
- `list_size` = `10`
- `min_score` = `40`
- `ai_enabled` = `true`
- `opt_out_handling` = `strict`

## 9. `Message log`
| Field | Type | Notes | Example |
|---|---|---|---|
| `log_id` | Single line text | Unique ID | `MSG-001` |
| `run_id` | Single line text | Run ID | `RUN-20261215-01` |
| `timestamp` | Single line text | ISO timestamp | `2026-12-15T09:00:05Z` |
| `channel` | Single select | `Email stand-in` | `Email stand-in` |
| `recipient` | Single line text | Dummy address | `mark@stonebridgesecure.example.com` |
| `subject` | Single line text | Digest subject | `S04 Weekly Signals: 10 firms ready for review` |
| `body` | Long text | Plain English weekly summary | `Run RUN-20261215-01 checked 58 firms...` |
| `status` | Single select | `Logged - not sent` | `Logged - not sent` |
