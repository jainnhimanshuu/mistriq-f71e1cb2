# MistriQ API findings
Verified against the supplied production website on 20 December 2026.

Base URL: https://backend-production-b2353.up.railway.app/api/v1

## Mistri
POST /assistant/guest/chat — public guest endpoint; verified HTTP 200 with a real answer.
Body: {"message":"Your question", "history":[{"role":"user","content":"Previous question"}], "guest_id":"Unique guest session ID"}
Response includes content, suggestions [{label,message}], degraded and gate.
POST /assistant/chat — authenticated assistant; body {message,history}.
POST /projects/{id}/chat — authenticated project assistant; body {message,conversation_id,experience:"mistri_chat",client_message_id}.

## Plan my home
Discovered from the production website API client; authenticated endpoints are not verified with an account.
POST /projects — create a project; get the full creation schema from the service owner before building a separate saved-plan client.
GET/PATCH /projects/{id}
GET /projects/{id}/building-program
POST /projects/{id}/building-program/interpret — {description}
PUT /projects/{id}/building-program — {program,expected_fact_version}
POST /projects/{id}/intake/confirm — {expected_fact_version}
GET /projects/{id}/intake-summary
GET /projects/{id}/validation
GET /projects/{id}/preliminary-estimate
POST /projects/{id}/architect-brief
GET /projects/{id}/snapshot
GET /projects/{id}/timeline
GET /projects returned HTTP 401 without Authorization. Existing account flow remains on https://mistriq-ai-production.up.railway.app/plan-my-home .

## Floor plans and images
POST /tools/floorplan/generate — public endpoint discovered in production client; full input schema not supplied.
GET /tools/floorplan/render/status — verified HTTP 200, body {"status":"unreachable","error":"All connection attempts failed"}.
POST /tools/floorplan/render — public concept-render endpoint discovered in production client; full input schema not supplied. Do not claim live rendering works until upstream is restored and request/response contracts are supplied.

## Local app behaviour
Guest advice uses the existing Mistri service, not a replacement model. Form submissions explicitly disclose the destination. No accounts, saved plans or original user data have been migrated. Home-planning form provides advice, and links to original authenticated planning to save a project. Architectural inspiration comes from the supplied archive and is not represented as a generated plan.

## Public tools (verified 20 December 2026)
POST /tools/home-build-estimate — {city, area, area_type: built|carpet, area_unit: sqft|sqm, quality: basic|medium|premium, contingency_pct, fees_pct, escalation_pct (0-100)} -> rows, composition, total, low, high, per_sqft, tier_label, rates.as_of.
POST /tools/plywood-quantity — {units:[{kind: wardrobe|kitchen_base|kitchen_wall|shelf_unit|tv_unit, quantity, width, height, depth, shelves, shutters, back_panel}], unit: mm|ft, carcass_mm: 16|18|19, back_mm: 6|8|9, wastage_pct 0-50}.
GET /vastu/colour-wheel — nine directions with guidance (en/hi/mr) and Asian Paints shades.
GET /tools/calculator/rules, GET /tools/mep/symbols — rule sets for the tile calculator and layout planner (not used here yet).
GET /marketplace/layout/home, /marketplace/catalogue/localities, /marketplace/commercial/policy — shop home sections, serviceable cities, delivery terms.

## Accounts
POST /auth/login {email,password} and POST /auth/register {email,password (min 8),full_name} return {access_token, refresh_token} (seen in the production client; success not verified with a real account). Wrong details: 401 "Incorrect email or password." (verified).
GET /auth/me (Bearer), POST /auth/refresh {refresh_token}, POST /auth/logout {refresh_token} (Bearer). Phone sign-in uses /auth/phone/config and /auth/phone/verify with an external OTP provider; not wired here.
