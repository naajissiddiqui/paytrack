# PayTrack — Payment Activity Tracker

A React Native CLI + Node.js/Express app for tracking payment activity records, built with TypeScript, NativeWind, Redux Toolkit (RTK Query), and React Navigation.

## What It Does

- Shows a **Total Payments** card calculated dynamically from every record returned by the backend (formatted in INR).
- Lists recent transactions sorted newest first with recipient initials, description, date, and amount.
- Lets you add a new payment with client-side and server-side validation, prevents duplicate submissions, and preserves form input if a request fails.
- Handles loading, empty, error (with retry), and success states, plus pull-to-refresh on the dashboard.
- Refreshes the dashboard automatically after adding a record via RTK Query cache invalidation.

## Tech Stack

- **Mobile (`mobile/`):** React Native CLI `0.81.6` (no Expo), TypeScript, NativeWind `4.2.7` + Tailwind CSS `3.4`, Redux Toolkit + RTK Query, React Navigation (native stack), `react-native-safe-area-context`, `react-native-screens` `4.16.0`, `react-native-reanimated` `4.1.7`, and `@react-native-vector-icons/ionicons`.
- **Backend (`backend/`):** Node.js, Express `4`, TypeScript, CORS, dotenv, in-memory array storage, Jest + Supertest.

## Folder Structure

```text
payment-activity-tracker/
├── backend/
│   ├── src/
│   │   ├── controllers/paymentController.ts
│   │   ├── data/payments.ts          # Seed data + in-memory store
│   │   ├── middleware/               # errorHandler & 404 handler
│   │   ├── routes/paymentRoutes.ts
│   │   ├── types/payment.ts
│   │   ├── utils/validation.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/payment.test.ts
│   ├── .env.example
│   └── package.json
├── mobile/
│   ├── android/                      # React Native Android project
│   ├── ios/                          # React Native iOS project
│   ├── __tests__/
│   ├── src/
│   │   ├── components/               # SummaryCard, PaymentCard, InputField, states
│   │   ├── constants/config.ts       # Reads API_BASE_URL from .env
│   │   ├── navigation/AppNavigator.tsx
│   │   ├── screens/                  # DashboardScreen, AddPaymentScreen
│   │   ├── services/paymentApi.ts    # RTK Query API slice
│   │   ├── store/store.ts
│   │   ├── types/
│   │   └── utils/                    # currency, date, validation
│   ├── App.tsx
│   ├── babel.config.js
│   ├── metro.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
├── package.json
└── README.md
```

## Prerequisites

- Node.js `>= 20` and npm
- JDK 17 (for Android Gradle builds)
- Android Studio / Android SDK (API 36) + Platform-Tools (`adb`)
- `JAVA_HOME` and `ANDROID_HOME` configured

## Setup

Install dependencies for both apps:

```powershell
cd backend
npm install
Copy-Item .env.example .env

cd ..\mobile
npm install
Copy-Item .env.example .env
```

### Connecting the Mobile App to the Backend

The mobile app reads `API_BASE_URL` from `mobile/.env` (loaded via `react-native-dotenv`). If `.env` is missing or empty, it falls back to `http://10.0.2.2:5000` on Android and `http://localhost:5000` on iOS.

- **Android Emulator:** `API_BASE_URL=http://10.0.2.2:5000` (default)
- **Physical phone over Wi-Fi:** set `API_BASE_URL=http://<YOUR_PC_IPV4>:5000` (find your IP with `ipconfig`). Make sure Windows Firewall allows inbound TCP on port `5000`.
- **Physical phone over USB debugging:** run `adb reverse tcp:5000 tcp:5000` and set `API_BASE_URL=http://localhost:5000`.

After changing `mobile/.env`, restart Metro with `--reset-cache`.

The backend binds to `HOST=0.0.0.0` and `PORT=5000` by default so both emulators and phones on the same Wi-Fi can reach it.

## Running the App

From the repo root (use separate terminals):

```powershell
# 1. Start the backend API
npm run backend:dev

# 2. Start Metro (add -- --reset-cache after editing mobile/.env)
npm run mobile:start

# 3. Run on emulator or USB-connected Android device
npm run mobile:android
```

## API Overview

Base URL: `http://localhost:5000` (or `http://10.0.2.2:5000` on Android Emulator).

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Basic health check (`200`) |
| `GET` | `/payments` | Returns all payments sorted newest first (`200`) |
| `POST` | `/payments` | Validates and adds a payment; server generates `id` and `date` (`201`) |

Example `POST /payments` request:

```json
{
  "recipient": "Aman Verma",
  "amount": 300,
  "description": "Movie tickets"
}
```

Example `GET /payments` response shape:

```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "recipient": "Rahul Sharma",
      "amount": 500,
      "description": "Dinner payment",
      "date": "2026-12-19T18:30:00.000Z"
    }
  ]
}
```

Validation errors return `400` with `{ success: false, message, errors }`. Unknown routes return `404` and unexpected errors return `500`.

## Testing

```powershell
# Backend (typecheck, build, Jest + Supertest)
npm --prefix backend run typecheck
npm run backend:build
npm run backend:test

# Mobile (typecheck, ESLint, Jest)
npm run mobile:typecheck
npm --prefix mobile run lint
npm run mobile:test
```

Quick manual check with `curl`:

```bash
curl http://localhost:5000/payments
curl -X POST http://localhost:5000/payments \
  -H "Content-Type: application/json" \
  -d '{"recipient":"Kiran Rao","amount":450.5,"description":"Team lunch"}'
```

## Building the Android Debug APK

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17.0.20.1"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
cd mobile\android
.\gradlew.bat assembleDebug
```

Output: `mobile/android/app/build/outputs/apk/debug/app-debug.apk` (~146.7 MB, signed debug APK verified with `apksigner`, includes all 4 ABIs and `Ionicons.ttf`).

*(Debug APKs need Metro running to load the JS bundle; for a USB phone, run `adb reverse tcp:8081 tcp:8081`.)*

## Limitations

- **In-memory storage:** Records live in a TypeScript array in `backend/src/data/payments.ts`, so restarting the server resets the list to the 7 sample payments.
- **No auth or real transfers:** Single-user activity tracker only, INR formatting only.

## Demo Walkthrough

1. Start the backend (`npm run backend:dev`) and Metro (`npm run mobile:start`).
2. Open PayTrack on the phone/emulator — show the total and recent transactions loading.
3. Tap **Add Payment**, submit empty/invalid input to show inline validation.
4. Add a valid payment, show the success banner, new record at the top, and updated total.
5. Pull down on the dashboard to demonstrate refresh.


