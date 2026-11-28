/**
 * blesssed Mind — settings
 * --------------------------------------------------------------
 * 1. Paste your Razorpay Key ID. Never paste the Key Secret here.
 *    Test keys start with rzp_test_ and live keys start with rzp_live_.
 * 2. Paste the blesssed Mind WhatsApp number: country code, digits only.
 *    Example: 9198XXXXXXXX
 * 3. Edit prices or course text below if you want to.
 *
 * This file is public once the site is on GitHub.
 */
window.BLESSED = {
  brand: "blesssed Mind",
  course: "Do It Now",
  razorpayKeyId: "",
  whatsappNumber: "919552523139",
  contactPhone: "+91 95525 23139",
  contactTel: "+919552523139",
  founder: {
    name: "Pavan Ingale",
    role: "Software engineer",
    years: 24,
    startedAge: "7 or 8",
    clarityYear: 2016,
  },
  delivery:
    "When a payment is confirmed, blesssed Mind writes to you on WhatsApp with how to begin. The 45-day personal course is different: ₹500 is the application fee and does not reserve a seat. If you are admitted, the course fee is ₹99,999.",
  courses: [
    {
      id: "overview",
      name: "Overview Session",
      format: "Start here",
      lane: "start",
      days: 1,
      unit: "session",
      minutes: "One session",
      price: 99,
      actual: 200,
      paymentLink: "https://rzp.io/rzp/1pAhUuPZ",
      paymentButtonId: "pl_U5TmIDIFh5nHYz",
      button: "Pay ₹99",
      summary:
        "See why you delay, and which practice fits the state of mind you have right now. This session does not count as a completed course.",
      includes: [
        "A clear look at your pattern of delay",
        "Which practice fits your state, place, and aim",
        "One small step you can take the same day",
      ],
    },
    {
      id: "intro",
      name: "Introductory",
      format: "Start here",
      lane: "start",
      days: 7,
      unit: "days",
      minutes: "Seven days",
      price: 2500,
      actual: 3500,
      paymentLink: "https://rzp.io/rzp/4gqZGRo8",
      paymentButtonId: "pl_U5U7fPSFNm2mAU",
      button: "Pay ₹2,500",
      summary:
        "The first full course. A week to begin the practice and keep it. Full attendance here counts toward the 45-day personal application.",
      includes: [
        "Daily practice for seven days",
        "The practice matched to your state",
        "Full attendance qualifies you to apply later",
      ],
    },
    {
      id: "adapt-group",
      name: "Adapt",
      format: "Group",
      lane: "group",
      days: 30,
      unit: "days",
      minutes: "Thirty days · group",
      price: 4999,
      actual: 15000,
      tag: "Most preferred",
      paymentButtonId: "pl_U5UCg9MQYtADR8",
      button: "Enroll & pay",
      summary:
        "Thirty days with a group, to adapt the practice to real days. Full attendance counts toward the personal application.",
      includes: [
        "Guided group practice with Pavan",
        "Sound, visual, mantra, progressive, and Reiki-informed settling, used when they fit",
        "You practise alongside others",
      ],
    },
    {
      id: "adapt-personal",
      name: "Adapt",
      format: "Personal",
      lane: "personal",
      days: 30,
      unit: "days",
      minutes: "Thirty days · personal",
      price: 29999,
      actual: 49999,
      paymentButtonId: "pl_U5UOxu7YxP8nnF",
      button: "Enroll & pay",
      summary:
        "The same thirty days, with personal guidance. The practice is chosen for your mind, your surroundings, and your aim.",
      includes: [
        "One-to-one guidance from Pavan",
        "A path adjusted as your state changes",
        "Full attendance counts toward the personal application",
      ],
    },
    {
      id: "serious-group",
      name: "Serious Practice",
      format: "Group",
      lane: "group",
      days: 45,
      unit: "days",
      minutes: "Forty-five days · group",
      price: 60000,
      actual: 90000,
      paymentButtonId: "pl_U5UIM47Ei3woc6",
      button: "Enroll & pay",
      summary:
        "Forty-five days for the serious practitioner, walked with a group. Deeper than the month, and still a course you can enrol in directly.",
      includes: [
        "A longer group practice for people who will stay with it",
        "More time to make the matched practice a habit",
        "Full attendance counts toward the personal application",
      ],
    },
    {
      id: "serious-personal",
      name: "Serious Practice",
      format: "Personal",
      lane: "personal",
      days: 45,
      unit: "days",
      minutes: "Forty-five days · personal",
      price: 99999,
      actual: 120000,
      applicationFee: 500,
      selective: true,
      seats: "8 places a year",
      paymentButtonId: "pl_U5ULudCf2FQP7L",
      button: "Apply · ₹500",
      priceNote:
        "Course fee if you are admitted. The application fee is ₹500. Paying it does not reserve a seat. Admission is by questionnaire, your practice, an interview, and a declaration.",
      summary:
        "Extremely selective. Eight people a year. You must already have finished one full course with full attendance. The overview session does not count. Timing is fixed. There is no negotiation.",
      includes: [
        "Questionnaire, your practice, and other criteria",
        "You clear an interview and share a declaration",
        "Motive, willingness, commitment, and readiness to follow every guideline",
      ],
    },
  ],
};
