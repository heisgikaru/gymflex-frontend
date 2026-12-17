# GymFlex Frontend

Client interface for **GymFlex**, a location-based gym discovery and flexible day-pass booking platform.

* **Backend Repository:** [heisgikaru/gymflex-backend](https://github.com/heisgikaru/gymflex-backend)
* **Default Branch:** `main`
* **Course / Project:** APT 4900A (United States International University–Africa)
* **Lecturer:** Prof. Stanley Githinji
* **SDG Alignment:** SDG 3 (Good Health and Well-Being) & SDG 9 (Industry, Innovation, and Infrastructure)

## Tech Stack

* **UI:** React
* **Mapping:** Leaflet.js
* **Payments:** Paystack Inline API

## Features

* Interactive map-based gym discovery using Leaflet.js
* Flexible day-pass booking flow integrated with Paystack Inline checkout
* End-to-end connection to the GymFlex Express/MongoDB backend for live gym data, bookings, and approval status

## Prerequisites

* Node.js installed locally
* Running instance of [gymflex-backend](https://github.com/heisgikaru/gymflex-backend) on `http://localhost:5000`

## Local Setup

1. **Clone the repository**
   ```bash
   git clone [https://github.com/heisgikaru/gymflex-frontend.git](https://github.com/heisgikaru/gymflex-frontend.git)
   cd gymflex-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (if used)**
   Create a local `.env` file matching the variable names referenced in `src/` (only place **public** values such as your API base URL or Paystack public test key `pk_test_...` in frontend config—never place `sk_...` secret keys in the frontend).

4. **Start the development server**
   ```bash
   npm run dev
   ```
   *(If your `package.json` uses a `start` script instead of `dev`, run `npm start`.)*

   By default, the app runs on `http://localhost:3000`, which is pre-authorized in the backend CORS allowlist.

## Build for Production

```bash
npm run build
```

## Security Notes

* `node_modules/`, `.env`, `dist/`, and `build/` are excluded via `.gitignore`.
* Only public Paystack keys (`pk_test_...`) belong in client-side code; all secret keys stay on the backend.

## Author

Mark Waweru Gikaru ([@heisgikaru](https://github.com/heisgikaru))