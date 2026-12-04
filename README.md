# resend-send-email

Send-only email service built with NestJS and [Resend](https://resend.com/docs). It does not create or manage contacts, segments, or audiences. Those are maintained in the Resend dashboard.

## Transactional vs marketing

**Transactional** (`POST /transactional/send`) sends one email to any recipient. Resend bills these by the number of emails sent. The body is plain text from the caller; the service escapes it before placing it in HTML and also sends a plain-text part. Transactional mail does not include an unsubscribe link.

**Marketing broadcasts** (`POST /marketing/broadcasts`) create a broadcast and send it immediately. With no `segmentId`, it uses `RESEND_SEGMENT_ID`. Pass `segmentId` to send to a different segment you already have in the dashboard. Only subscribed contacts in that segment receive it. Resend bills broadcasts by the number of contacts. The HTML must contain `{{{RESEND_UNSUBSCRIBE_URL}}}`. If the payload omits it, the service appends an unsubscribe link.

The default sender `onboarding@resend.dev` can only deliver to the email address of the Resend account.

## Setup

Copy `.env.example` to `.env` and fill in:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `EMAIL_FROM` | Sender address, for example `onboarding@resend.dev` |
| `RESEND_SEGMENT_ID` | Default segment id. Other segments are passed per request |
| `PORT` | HTTP port (default `3000`) |

The process exits on startup if `RESEND_API_KEY`, `EMAIL_FROM`, or `RESEND_SEGMENT_ID` is missing.

```bash
npm install
npm run start:dev
```

## Try the endpoints

Transactional:

```bash
curl -X POST http://localhost:3000/transactional/send \
  -H 'Content-Type: application/json' \
  -d '{"to":"you@example.com","subject":"Hello","message":"This is a test."}'
```

Marketing broadcast (sends to every subscribed contact in the configured segment):

```bash
curl -X POST http://localhost:3000/marketing/broadcasts \
  -H 'Content-Type: application/json' \
  -d '{"subject":"Newsletter","html":"<p>Hello from the segment.</p>"}'

To another existing segment:

```bash
curl -X POST http://localhost:3000/marketing/broadcasts \
  -H 'Content-Type: application/json' \
  -d '{"segmentId":"78261eea-8f8b-4381-83c6-79fa7120f1cf","subject":"Newsletter","html":"<p>Hello from the segment.</p>"}'
```
```

A successful call returns `{ "id": "<resend-id>" }`.
