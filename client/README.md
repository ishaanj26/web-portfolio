# Web Portfolio Client

The frontend for this portfolio is a React application built with Vite and styled with Tailwind CSS.

## Requirements

- Node.js 18 or newer
- npm

## Installation

From the repository root:

```powershell
cd client
npm install
```

To install exactly the dependencies recorded in `package-lock.json`, use:

```powershell
npm ci
```

## Environment Variables

The contact form sends submissions to the Express backend through `VITE_API_URL`.

Create `client/.env`:

```dotenv
VITE_API_URL=http://localhost:5000
```

Restart the Vite development server after changing environment variables. Do not commit `.env` files containing credentials or local secrets.

## Run the Client

```powershell
npm run dev
```

Vite will print the local URL in the terminal. The default is usually [http://localhost:5173](http://localhost:5173).

To run the frontend and contact form locally, configure and start the backend in a second terminal. Create `server/.env` with your SMTP account settings:

```dotenv
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-sender@gmail.com
SMTP_PASS=your-smtp-app-password
CONTACT_EMAIL=ishaanj2612@gmail.com
MONGO_URI=your-mongodb-connection-string
```

Use the SMTP settings for your email provider. For Gmail, use an App Password instead of your regular account password. Keep these values in `server/.env`; never put SMTP credentials in `client/.env` or commit them. `MONGO_URI` is optional: when configured and connected, submissions are also saved to MongoDB.

```powershell
cd server
npm ci
npm start
```

The backend runs on `http://localhost:5000` by default. The contact form emails each message to `CONTACT_EMAIL` and uses the sender's email as the reply-to address.

## Available npm Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the client project |
| `npm ci` | Install dependencies exactly as recorded in `package-lock.json` |

For example, to verify a production build:

```powershell
npm run lint
npm run build
npm run preview
```

## Project Structure

- `src/` - React source code
- `src/pages/` - Page sections
- `src/components/` - Reusable components
- `public/` - Static files such as images and the resume
- `vite.config.js` - Vite plugins and configuration
- `package.json` - npm scripts and dependencies
