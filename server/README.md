# Web Portfolio Server

The backend is an Express API for the portfolio contact form. It emails each submitted message to the configured Gmail address and does not store submissions in a database.

## Requirements

- Node.js
- npm
- SMTP credentials from an email provider

## Installation

From the repository root:

```powershell
cd server
npm ci
```

## Environment Variables

Create a `server/.env` file:

```dotenv
PORT=5000

# Gmail sender account and App Password
SMTP_USER=your-sender@gmail.com
SMTP_PASS=your-smtp-app-password

# Gmail destination for contact-form messages
CONTACT_EMAIL=ishaanj.work@gmail.com
```

`PORT` defaults to `5000` if omitted. Contact submissions are only emailed and are not saved to a database. Keep `.env` private and never commit real credentials.

## Run the Server

```powershell
npm start
```

The API listens on `http://localhost:5000` by default. The `start` script uses Nodemon to restart the server when files change.

## Contact Endpoint

`POST /submit` expects a JSON body with a name, valid email address, and message:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "description": "Hello!"
}
```

The server sends the message to `CONTACT_EMAIL` and sets the submitter's address as the reply-to address. Invalid submissions receive `400`; missing SMTP configuration receives `503`; email delivery errors receive `502`.
