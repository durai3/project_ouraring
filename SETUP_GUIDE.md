# Oura Ring 4 E-Commerce - Local Setup Guide

## Prerequisites

You should already have:
- Node.js (v16 or higher)
- npm or pnpm installed

## Step 1: Set Up Supabase (Free)

### 1.1 Create a Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Sign Up"** and create a free account
3. Verify your email

### 1.2 Create a New Project
1. Click **"New Project"** in your dashboard
2. Fill in the details:
   - **Project Name:** `oura-ring-ecommerce` (or any name)
   - **Database Password:** Create a strong password (save this!)
   - **Region:** Choose the closest to you
3. Click **"Create new project"** and wait for it to initialize (2-3 minutes)

### 1.3 Get Your Database URL
1. Once the project is created, go to **Settings** → **Database**
2. Look for the **Connection string** section
3. Copy the **URI** (it looks like: `postgresql://postgres:PASSWORD@host:5432/postgres`)
4. **Important:** Replace `[YOUR-PASSWORD]` with the password you created in step 1.2

## Step 2: Clone/Download the Project

### Option A: If you have Git
```bash
git clone <your-repo-url>
cd oura-ring-ecommerce
```

### Option B: Download the folder
- Extract the project folder to your desired location
- Open the folder in VS Code

## Step 3: Install Dependencies

Open the terminal in VS Code (Ctrl + ` or View → Terminal) and run:

```bash
pnpm install
```

If you don't have pnpm, install it first:
```bash
npm install -g pnpm
```

Or use npm instead:
```bash
npm install
```

## Step 4: Set Up Environment Variables

1. In the project root, create a file named `.env.local`
2. Add the following (replace with your actual values):

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@YOUR_HOST:5432/postgres
JWT_SECRET=your-secret-key-here-min-32-characters-long
VITE_APP_ID=your-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=your-owner-id
OWNER_NAME=Your Name
BUILT_IN_FORGE_API_KEY=your-api-key
BUILT_IN_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your-frontend-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id
VITE_APP_TITLE=Oura Ring 4
VITE_APP_LOGO=/logo.svg
```

**For local development, you can use placeholder values for most of these.** The critical one is `DATABASE_URL`.

## Step 5: Set Up the Database

Run the database migrations:

```bash
pnpm db:push
```

This will create the `orders` and `users` tables in your Supabase database.

## Step 6: Run the Development Server

Start the development server:

```bash
pnpm dev
```

You should see output like:
```
Server running on http://localhost:3000/
```

## Step 7: Open in Browser

1. Open your browser
2. Go to `http://localhost:3000`
3. You should see the Oura Ring 4 landing page!

## Testing the Order Form

1. Scroll down to the **Purchase Section**
2. Fill in the form with test data:
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Phone: `+65 1234 5678`
   - Shipping Address: `123 Main Street, Singapore`
3. Click **"Complete Order"**
4. You should see a success toast notification
5. Check your Supabase dashboard to see the order saved in the `orders` table

## Running Tests

To run the vitest unit tests:

```bash
pnpm test
```

All tests should pass (5/5).

## Project Structure

```
oura-ring-ecommerce/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (Home.tsx)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # tRPC client setup
│   │   ├── index.css      # Global styles
│   │   └── App.tsx        # Main app component
│   └── public/            # Static assets (images)
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedures (orders, auth)
│   ├── db.ts              # Database queries
│   ├── orders.test.ts     # Order tests
│   └── _core/             # Core framework files
├── drizzle/               # Database schema
│   └── schema.ts          # Table definitions
├── package.json           # Dependencies
├── .env.local             # Environment variables (create this)
└── SETUP_GUIDE.md         # This file
```

## Troubleshooting

### "DATABASE_URL is not set"
- Make sure you created `.env.local` in the project root
- Verify the database URL is correct
- Restart the dev server after adding the env file

### "Cannot connect to database"
- Check your Supabase project is running
- Verify the password in the DATABASE_URL is correct
- Make sure your IP is not blocked (Supabase usually allows all IPs by default)

### "Port 3000 is already in use"
- Kill the process using port 3000, or change the port in the dev server

### "pnpm command not found"
- Install pnpm globally: `npm install -g pnpm`
- Or use npm instead: `npm install` and `npm run dev`

## Next Steps

1. **Customize the design** – Edit `client/src/pages/Home.tsx` and `client/src/index.css`
2. **Add more features** – Create new tRPC procedures in `server/routers.ts`
3. **Deploy** – Use Vercel, Railway, or Render for hosting

## Need Help?

- Supabase docs: https://supabase.com/docs
- tRPC docs: https://trpc.io
- React docs: https://react.dev

Happy coding! 🚀
