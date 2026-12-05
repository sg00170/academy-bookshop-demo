# Academy Textbook Ordering Demo

Students and parents can open an academy’s link or scan its QR code to find the textbooks assigned to their class and place a guest order. The admin view lets you manage textbook assignments, update shipping status, and simulate refunds.

## Try the demo

1. Select a grade and course, then add the assigned textbooks to your cart.
2. Choose a four-digit demo PIN at checkout. To look up the order later, enter the order number and PIN in the same browser.
3. Open the admin view to find the order, update its shipping status, or issue a simulated refund.
4. To try the flow for another academy, register one in the admin view and assign its textbooks. The generated link and QR code include the demo academy name and textbook assignments.

Orders are stored locally in each browser. Payments and refunds are simulated, and the admin view is open for demonstration. Use sample details when placing an order.

## Run locally

With Node.js 22 installed, run:

```sh
npm ci
npm run dev
```

To generate the static site in `out/`, run `npm run build`.

## Deploy to Vercel

Import the GitHub repository into Vercel. Select the Next.js preset and use the repository root as the project directory. The demo runs without environment variables. With `main` set as the production branch, pushes to `main` deploy to production and pull requests get preview deployments.
