# AppSheet / Internal Mobile App Plan

Status: skeleton
Owner: Operations / Project Lunar
Canonical scope: technician field app, AppSheet MVP, future custom mobile app, map routing, payment workflow, CRM webhooks, debriefs, payroll preview, and gamification.

## Purpose

This plan defines the internal technician mobile experience. AppSheet is the MVP layer. A future custom mobile app can replace or extend AppSheet when native routing, payments, offline behavior, and game-style interactions require deeper platform control.

## Gamified Technician Field App, Map Routing, Tap Payment, Debrief, Payroll, And CRM Webhook Layer

Add a modern gamified technician UI that makes service calls feel like a focused field mission rather than a basic form app.

The technician experience should feel like a modern mobile game / operations app:

- clear mission cards
- progress bars
- map-based routing
- daily streaks
- job completion points
- debrief score
- earnings preview
- payment completion badge
- review request completion badge
- inventory usage tracking
- customer satisfaction score
- payroll self-audit link
- CRM sync status

## Technician Game Loop

Every service call follows this loop:

Assigned Job -> Accept / Acknowledge -> Navigate -> Arrive -> Start Job -> Complete Checklist -> Add Notes -> Add Photos -> Collect Payment -> Customer Sign-Off -> Debrief -> Review Request -> Payroll Calculation Preview -> Sync to CRM -> Next Destination

The app should show this as a visual mission path.

## Technician Home UX

Technician home screen:

- today's mission list
- current mission
- next destination
- live map card
- route ETA
- on-time score
- completed jobs
- current earnings estimate
- daily points
- streak
- pending debriefs
- pending payments
- material requests
- payroll self-audit button

Primary buttons:

- Start Travel
- Open Route
- Arrived
- Start Job
- Request Material
- Upload Photo
- Complete Job
- Take Payment
- Debrief
- Next Job

## Real Map Routing

Add real map and routing support.

Initial AppSheet version:

- use job address map view
- use action button to open Google Maps / Apple Maps navigation
- show job pins
- show technician's assigned jobs
- show route order manually

Future custom app version:

- real-time map
- optimized route sequencing
- traffic-aware ETA
- technician location tracking
- dispatch live map
- route deviation alerts
- next-best-job routing
- travel time comparison
- mileage logging

Required map fields:

Jobs:

- service_address
- latitude
- longitude
- scheduled_start
- scheduled_end
- assigned_technician_id
- route_order
- travel_status
- eta_minutes

Technicians:

- current_latitude
- current_longitude
- last_location_update
- location_tracking_enabled
- home_base_latitude
- home_base_longitude

Route Events:

- route_event_id
- technician_id
- job_id
- event_type
- latitude
- longitude
- timestamp
- estimated_eta
- actual_arrival_time
- mileage_estimate
- notes

Route event types:

- travel_started
- navigation_opened
- arrived
- route_changed
- delayed
- job_started
- job_completed

## Tap Payment Flow

Add tap payment support as a payment workflow.

Do not assume AppSheet can directly perform tap-to-pay natively without a supported provider. I cannot confirm tap-to-pay support from this repository alone; provider SDK, country, hardware, device OS, and account requirements must be verified before implementation.

Design payment provider adapters.

Possible providers:

- Stripe Terminal
- Square Terminal
- Moneris
- Clover
- QuickBooks Payments
- other Canadian-compatible payment provider

Payment architecture:

Technician App -> Payment Action -> Payment Provider -> Payment Result Webhook -> CRM / Job Update -> Invoice / Payment Status -> Payroll / Commission Visibility

Payment fields:

Payments:

- payment_id
- job_id
- customer_id
- technician_id
- amount
- currency
- payment_method
- provider
- provider_transaction_id
- payment_status
- paid_at
- receipt_url
- failure_reason
- synced_to_crm
- synced_to_accounting
- created_at

Payment statuses:

- pending
- authorized
- paid
- failed
- refunded
- cancelled
- disputed

Technician payment UX:

- show invoice amount
- show balance due
- Take Payment button
- Tap / Card / Link option
- payment success animation
- receipt sent indicator
- payment sync badge
- commission impact preview

Important:

Do not claim tap-to-pay is implemented unless the payment provider SDK and device requirements are confirmed.

In AppSheet MVP:

- launch payment link
- record payment intent
- capture payment status through webhook
- show paid / unpaid status

In custom mobile version:

- integrate supported terminal SDK or Tap to Pay SDK
- capture payment directly
- sync transaction via webhook

## CRM Webhook Sync

Every technician action should be able to trigger a webhook into CRM or the custom backend.

Webhook events:

- job_acknowledged
- travel_started
- technician_arrived
- job_started
- checklist_completed
- photo_uploaded
- payment_collected
- customer_signature_collected
- job_completed
- debrief_submitted
- review_request_sent
- payroll_event_created
- material_requested
- inventory_used

Webhook payload must include:

- tenant_id
- technician_id
- job_id
- external_job_number
- event_type
- timestamp
- source_app
- user_email
- location_context when available
- before_state
- after_state
- audit_id

Webhook rules:

- all webhook events must be auditable
- retry on failure
- idempotency key required
- do not duplicate CRM notes
- failed webhooks must show in admin sync dashboard
- webhook secrets must not be stored in user-editable tables

## Job Debrief Flow

Every completed job requires a technician debrief.

Debrief purpose:

- confirm work completed
- capture materials used
- capture upsell opportunities
- capture customer concerns
- capture photos
- trigger payroll calculation
- trigger marketing/review follow-up
- update CRM

Debrief fields:

Job_Debriefs:

- debrief_id
- job_id
- technician_id
- external_job_number
- work_completed_summary
- materials_used_summary
- customer_mood
- customer_objections
- equipment_condition
- follow_up_required
- estimate_opportunity
- review_request_recommended
- payment_collected
- callback_risk
- warranty_risk
- safety_notes
- technician_confidence
- completion_score
- submitted_at

Debrief UX:

- short guided wizard
- one question per screen
- required completion summary
- material usage checklist
- customer mood selector
- upsell opportunity selector
- payment confirmation
- review request confirmation
- submit debrief
- show earnings impact
- unlock next job

Gamified debrief scoring:

- checklist completed
- photos uploaded
- payment collected
- notes submitted
- customer issue clearly summarized
- review request sent
- no missing required fields

Score labels:

- Complete
- Strong
- Needs Review
- Missing Info

## Payroll Calculator Link

Every completed job should show technician estimated earnings.

Payroll calculator must connect:

- job type
- piecework rules
- commission rules
- invoice amount
- payment status
- time tracked
- bonuses
- after-hours flags
- weekend flags
- callback deductions if applicable
- approval status

Technician earnings UI:

- estimated job pay
- piecework amount
- commission amount
- bonus amount
- hours tracked
- pending approval
- disputed amount button
- pay period total
- Powerpay export status hidden from technician unless allowed

Payroll calculation events:

- job_completed
- payment_collected
- debrief_submitted
- manager_approved
- payroll_exported

Technician self-audit:

- see calculation breakdown
- flag discrepancy
- add note
- submit dispute
- manager review queue

## Gamification System

Gamification must improve quality, not encourage unsafe rushing.

Do not reward speed alone.

Reward:

- on-time arrival
- completed checklist
- accurate notes
- photo compliance
- payment completion
- low callback rate
- high customer rating
- clean debrief
- inventory accuracy
- review request sent
- safety compliance
- first-time fix

Do not reward:

- skipping steps
- rushing jobs
- unsafe driving
- overselling
- pressuring customers
- hiding callback risks

Game elements:

- daily mission progress
- weekly streaks
- achievement badges
- quality score
- completion score
- customer care score
- first-time-fix score
- inventory accuracy score
- earnings progress
- team leaderboard optional
- private personal score by default

Badges:

- On-Time Pro
- Clean Debrief
- First-Time Fix
- Five-Star Ready
- Inventory Accurate
- Payment Complete
- Safety First
- Customer Hero
- No Callback Streak

Leaderboard rules:

- manager-enabled only
- quality-weighted
- no raw earnings leaderboard by default
- no public shame metrics
- allow private personal progress

## Modern Game-App UI Style

Technician UI should use:

- mission cards
- progress bars
- bottom navigation
- large thumb-friendly buttons
- map cards
- status chips
- animated completion states
- earnings cards
- checklist progress
- route timeline
- swipe actions
- haptic feedback in custom app
- offline sync indicator
- sync success badges
- dark mode option

Main screens:

- Mission Home
- Route Map
- Current Job
- Job Checklist
- Materials
- Photos
- Payment
- Debrief
- Earnings
- Profile / Scorecard

Bottom navigation:

- Today
- Map
- Jobs
- Pay
- Profile

## AppSheet MVP Implementation

In AppSheet, implement first:

- Technician Mission Home dashboard
- Today's Jobs deck view
- Current Job detail view
- Open Google Maps action
- Start Travel action
- Arrived action
- Start Job action
- Complete Checklist action
- Upload Photos action
- Request Material action
- Payment Link action
- Debrief form
- Payroll Estimate view
- Sync Status field
- Gamified score fields

Use AppSheet actions and bots for:

- status updates
- debrief required
- payment status update
- payroll event creation
- manager notification
- CRM webhook trigger
- material request trigger

AppSheet limitations:

- no guaranteed native tap-to-pay without provider integration
- limited real-time map tracking
- limited game animation
- limited advanced routing
- webhook logic should be moved to backend when possible

## Custom App Future Implementation

Future custom mobile/PWA version:

- React Native or Expo
- Mapbox / Google Maps SDK
- Stripe Terminal or supported Canadian payment provider
- WebSocket live sync
- push notifications
- offline IndexedDB / SQLite
- background location with consent
- native camera
- haptics
- gamified animations
- real-time dispatch visibility
- payroll calculator embedded
- CRM webhook worker queue

## Acceptance Criteria

This layer is complete when:

- technician mission loop is documented
- job debrief flow is defined
- gamification system rewards quality, not speed
- map routing MVP and future routing are separated
- tap payment provider adapter is planned
- payment webhook model is documented
- payroll calculator connection is defined
- CRM webhook events are listed
- AppSheet MVP actions are listed
- custom app future path is defined
- safety rules prevent gamification abuse
