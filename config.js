/**
 * Blessed Mind — settings
 * --------------------------------------------------------------
 * 1. Paste your Razorpay Key ID. Never paste the Key Secret here.
 *    Test keys start with rzp_test_ and live keys start with rzp_live_.
 * 2. Paste the Blessed Mind WhatsApp number: country code, digits only.
 *    Example: 9198XXXXXXXX
 * 3. Edit prices or course text below if you want to.
 *
 * This file is public once the site is on GitHub.
 */
window.BLESSED = {
  brand: "Blessed Mind",
  course: "Do It Now",
  razorpayKeyId: "",
  whatsappNumber: "",
  founder: {
    name: "Pavan Ingale",
    role: "Software engineer",
    years: 24,
    startedAge: "7 or 8",
    clarityYear: 2016,
  },
  delivery:
    "When the payment is confirmed, Blessed Mind writes to you on WhatsApp with how to begin. Each day you receive the practice, why it fits that day, and the one small step to take.",
  courses: [
    {
      id: "first",
      name: "First Step",
      step: "Decide",
      days: 7,
      minutes: "About 15 minutes a day",
      price: 1499,
      ribbon: "Start here",
      summary:
        "The thought, and the step that follows it. Seven days of telling the truth that starts the path, then doing one thing small enough to finish the same day.",
      forWhom: "You are tired of waiting until you feel ready.",
      outcome: "You have taken the first small step, on purpose, more than once.",
      includes: [
        "The decision: I want to change, and I will do it now",
        "One small step at the end of each day",
        "A kind way to begin again if you miss a day",
        "A first look at the pattern, without forcing a technique",
      ],
    },
    {
      id: "pattern",
      name: "Your Pattern",
      step: "See yourself",
      days: 14,
      minutes: "About 20 minutes a day",
      price: 2499,
      ribbon: "",
      summary:
        "Before a technique can help, you learn yourself, by your own seeing. Two weeks of watching how postponing actually happens in your day.",
      forWhom: "You have called it laziness, overthinking, or a missing skill, and the name has not freed you.",
      outcome: "You can describe your own pattern without borrowing someone else’s.",
      includes: [
        "Fourteen days of looking, not performing",
        "Where the delay shows up: start, middle, or finish",
        "Notes you make yourself, in your own words",
        "A short practice only after the pattern is named",
      ],
    },
    {
      id: "triggers",
      name: "Triggers",
      step: "Find the spark",
      days: 21,
      minutes: "About 20 minutes a day",
      price: 3999,
      ribbon: "",
      summary:
        "A pattern has a spark. Three weeks to catch the trigger: the state of mind, the room, the hour, and the thought just before you delay.",
      forWhom: "You can feel the pattern afterwards, and you want to see what sets it off.",
      outcome: "You recognise a trigger early enough to choose a different step.",
      includes: [
        "Twenty-one days of noticing the moment before the delay",
        "State of mind, environment, and aim as three separate facts",
        "A simple record of what repeats",
        "One different response when a known trigger appears",
      ],
    },
    {
      id: "match",
      name: "Which, and Where",
      step: "Choose the practice",
      days: 30,
      minutes: "About 25 minutes a day",
      price: 5499,
      ribbon: "The decade’s clarity",
      summary:
        "Which technique, when, and where. A month of using sound, visual work, mantra, progressive practice, or Reiki-informed settling only when your state and your surroundings can follow it.",
      forWhom: "You have tried good practices that still did not meet the day you were having.",
      outcome: "You can choose a practice for the mind you have, in the room you are actually in.",
      includes: [
        "Thirty days of matched practice",
        "Sound, visual, mantra, progressive, and Reiki-informed settling",
        "When not to use a practice you admire",
        "A one-page map of state, place, and method",
      ],
    },
    {
      id: "change",
      name: "Make the Change",
      step: "Live it",
      days: 60,
      minutes: "About 30 minutes a day",
      price: 8999,
      ribbon: "",
      summary:
        "Seeing is not yet a change. Sixty slower days to alter the pattern you can now name. Not a trick, and not a war with yourself.",
      forWhom: "The pattern has been with you a long time, and you are ready to live differently inside it.",
      outcome: "The new step is no longer only an idea. It has a place in your week.",
      includes: [
        "Sixty days, paced so the work does not become another delay",
        "Changes chosen from your own triggers, not a generic list",
        "Practice that stays matched as the weeks change",
        "Two reviews you can send back to Blessed Mind",
      ],
    },
    {
      id: "version",
      name: "Your Own Version",
      step: "The full path",
      days: 90,
      minutes: "About 30 minutes a day",
      price: 12999,
      ribbon: "The complete path",
      full: true,
      summary:
        "The whole teaching, with enough time to make it yours. Learn yourself, find the triggers, match the practice, and take the first small step until it belongs to you.",
      forWhom: "You want the full path, and a better version of your own self — not someone else’s ideal.",
      outcome: "You can choose tomorrow’s practice yourself, then do the step that is waiting.",
      includes: [
        "Ninety days with Blessed Mind",
        "The full sequence: yourself, triggers, the fitting practice, the change",
        "All five families of practice, used only when they fit",
        "A closing guide for the days after the course ends",
      ],
    },
  ],
};
