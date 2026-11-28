# blesssed Mind — Do It Now

A one-page course site for **blesssed Mind**, the WhatsApp organisation of Pavan Ingale. The course is **Do It Now**: six lengths, from 7 to 90 days, for people who want to move out of procrastination.

The page is static. It can be hosted on GitHub Pages. Payments use Razorpay Checkout in the browser. The Razorpay **Key Secret never goes in this repo**.

## Before you publish

Edit `config.js`:

1. `razorpayKeyId` — from the Razorpay dashboard, API keys. Use a test key (`rzp_test_…`) first. A test key shows a banner on the site so nobody mistakes it for a real charge.
2. `whatsappNumber` — country code, digits only, for example `9198XXXXXXXX`.
3. Prices and course text, if you want them different.

Optional: add a portrait at `assets/pavan.jpg`. If the file is missing, the page shows the initials PI.

## Razorpay

1. Create an account at [razorpay.com](https://razorpay.com/) and finish KYC before live payments.
2. Generate API keys. Copy only the **Key ID** into `config.js`.
3. Leave the **Key Secret** in the dashboard.
4. When a student pays, open Razorpay → Payments and confirm the payment id before you send the course. This site cannot verify a signature, because that needs the secret on a server.

The overview session uses a Razorpay payment link in `config.js` (`paymentLink`). The button opens that page. Add the same field on another course when you create its link.

Checkout prefills the student’s name, email, and phone, and stores the course name in the payment notes.

## GitHub Pages

1. Push this folder to a public GitHub repository, on the `main` branch.
2. In the repository, open Settings → Pages.
3. Under Build and deployment, set Source to **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then save.
5. The site URL appears at the top of that settings page after a minute or two.

Until the key and WhatsApp number are set, the enroll button does not pretend that payment is open.

## Course list

| Course | Form | Sale price | Actual price |
| --- | --- | ---: | ---: |
| Overview Session | 1 session | ₹99 | ₹200 |
| Introductory | 7 days | ₹2,500 | ₹3,500 |
| Adapt | 30 days, group | ₹4,999 | ₹15,000 |
| Adapt | 30 days, personal | ₹29,999 | ₹49,999 |
| Serious Practice | 45 days, group | ₹60,000 | ₹90,000 |
| Serious Practice | 45 days, in person | ₹99,999.99 if admitted | ₹1,20,000 |

The in-person year is not sold from the button. The button takes the ₹500 application fee only. Change a fee in `config.js`. The story on the page lives in `index.html`.
