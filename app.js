(function () {
  const cfg = window.BLESSED;
  if (!cfg || !Array.isArray(cfg.courses)) return;

  const inr = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const waNumber = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  const key = String(cfg.razorpayKeyId || "").trim();
  const keyOk = /^rzp_(test|live)_/.test(key);

  document.querySelectorAll("[data-fact]").forEach((el) => {
    const fact = cfg.founder && cfg.founder[el.getAttribute("data-fact")];
    if (fact != null) el.textContent = fact;
  });

  const delivery = document.querySelector("#delivery-copy");
  if (delivery && cfg.delivery) delivery.textContent = cfg.delivery;

  const banner = document.querySelector("#test-banner");
  if (banner && keyOk && key.startsWith("rzp_test_")) banner.hidden = false;

  const secure = document.querySelector(".secure");
  if (secure) {
    secure.textContent = keyOk ? "Secured by Razorpay" : "Payment opens once Razorpay is connected.";
  }

  const payStep = document.querySelector("[data-pay-step]");
  if (payStep) {
    payStep.textContent = keyOk
      ? "Pay once through Razorpay."
      : waNumber
        ? "Write to Blessed Mind on WhatsApp to enrol."
        : "Enrollment opens here shortly.";
  }

  const footerWa = document.querySelector("#footer-wa");
  if (footerWa && waNumber) {
    footerWa.hidden = false;
    footerWa.href = "https://wa.me/" + waNumber;
  }

  const grid = document.querySelector("#course-grid");

  cfg.courses.forEach((course) => {
    const pace = course.days <= 14 ? "short" : course.days <= 30 ? "month" : "long";
    const card = document.createElement("article");
    card.className = "course";
    card.id = "course-" + course.id;
    card.dataset.pace = pace;
    const points = course.includes.slice(0, 3);
    card.innerHTML =
      "<p class='card-kicker'>" +
      escapeHtml(course.ribbon || course.step) +
      "</p><div class='days-row'><span class='days'>" +
      course.days +
      "</span><span class='days-unit'>days</span></div><h3>" +
      escapeHtml(course.name) +
      "</h3><p class='summary'>" +
      escapeHtml(course.summary) +
      "</p><ul>" +
      points.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") +
      "</ul><p class='price'>" +
      inr.format(course.price) +
      "</p><p class='minutes'>" +
      escapeHtml(course.minutes) +
      "</p><button class='btn light enroll' type='button'>Enroll &amp; pay</button>";
    card.querySelector(".enroll").addEventListener("click", () => openCheckout(course));
    grid.appendChild(card);
  });

  document.querySelectorAll("#course-filters button").forEach((button) => {
    button.addEventListener("click", () => {
      const pace = button.getAttribute("data-pace");
      document.querySelectorAll("#course-filters button").forEach((item) => {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      grid.querySelectorAll(".course").forEach((card) => {
        card.hidden = pace !== "all" && card.dataset.pace !== pace;
      });
    });
  });

  const questions = [
    {
      prompt: "What is most true of you today?",
      options: [
        { label: "I need to decide, and take one small step.", scores: { first: 4, pattern: 1 } },
        { label: "I do not yet see my own pattern clearly.", scores: { pattern: 4, triggers: 2 } },
        { label: "I can feel the pattern, but not what sets it off.", scores: { triggers: 4, match: 1 } },
        { label: "I have tried practices that did not fit the day I was having.", scores: { match: 4, change: 1 } },
        { label: "I can see it, and I am ready to change it.", scores: { change: 4, version: 2 } },
        { label: "I want the whole path, with time to make it mine.", scores: { version: 5 } },
      ],
    },
    {
      prompt: "How long has this postponing been with you?",
      options: [
        { label: "It belongs to this season of my life.", scores: { first: 2, pattern: 2 } },
        { label: "Many months.", scores: { triggers: 2, match: 2, change: 1 } },
        { label: "Years.", scores: { change: 2, version: 3 } },
      ],
    },
    {
      prompt: "How long can you give this on a working day?",
      options: [
        { label: "About 15 minutes.", scores: { first: 3, pattern: 2 } },
        { label: "About 20 to 25 minutes.", scores: { triggers: 2, match: 3, change: 1 } },
        { label: "About 30 minutes, and I can stay with it.", scores: { change: 2, version: 3 } },
      ],
    },
  ];

  const why = {
    first: "Begin with the decision and the first small step. Seven days is enough to feel whether this is yours.",
    pattern: "You need to learn your own pattern before a technique can be honest.",
    triggers: "You are ready to see what sets the pattern off: state, place, and the moment just before the delay.",
    match: "You need the part that took a decade to become clear — which practice, when, and where.",
    change: "You can already see the pattern. A longer course is for making the change, without turning it into another task you avoid.",
    version: "You asked for the whole path, and the time to become a better version of your own self.",
  };

  const chooser = document.querySelector("#chooser");
  let step = 0;
  const picked = [];

  function renderChooser() {
    const q = questions[step];
    chooser.innerHTML = "";
    const progress = document.createElement("p");
    progress.className = "progress";
    progress.textContent = "Question " + (step + 1) + " of " + questions.length;
    const title = document.createElement("h3");
    title.textContent = q.prompt;
    const options = document.createElement("div");
    options.className = "options";
    q.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option.label;
      button.addEventListener("click", () => {
        picked[step] = index;
        step += 1;
        if (step >= questions.length) renderResult();
        else renderChooser();
      });
      options.appendChild(button);
    });
    chooser.append(progress, title, options);
  }

  function renderResult() {
    const scores = {};
    cfg.courses.forEach((course) => (scores[course.id] = 0));
    picked.forEach((optionIndex, questionIndex) => {
      const scoresForOption = questions[questionIndex].options[optionIndex].scores;
      Object.keys(scoresForOption).forEach((id) => {
        scores[id] = (scores[id] || 0) + scoresForOption[id];
      });
    });
    let best = cfg.courses[0];
    cfg.courses.forEach((course) => {
      if (scores[course.id] > scores[best.id]) best = course;
    });

    chooser.innerHTML = "";
    const result = document.createElement("div");
    result.className = "result";
    result.innerHTML =
      "<p class='progress'>A length that fits these answers</p><h3>" +
      best.days +
      " days · " +
      escapeHtml(best.name) +
      "</h3><p>" +
      escapeHtml(why[best.id] || best.summary) +
      "</p><p class='price'>" +
      inr.format(best.price) +
      "</p>";
    const enroll = document.createElement("button");
    enroll.className = "btn";
    enroll.type = "button";
    enroll.textContent = "Enroll in " + best.name;
    enroll.addEventListener("click", () => openCheckout(best));
    const again = document.createElement("button");
    again.className = "back";
    again.type = "button";
    again.textContent = "Answer again";
    again.addEventListener("click", () => {
      step = 0;
      picked.length = 0;
      renderChooser();
    });
    result.append(enroll, again);
    chooser.appendChild(result);
  }

  renderChooser();

  const dialog = document.querySelector("#checkout");
  const form = document.querySelector("#checkout-form");
  const success = document.querySelector("#checkout-success");
  const error = document.querySelector("#form-error");
  const status = document.querySelector("#pay-status");
  let active = null;
  let paying = false;

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => dialog.close());
  });

  function openCheckout(course) {
    active = course;
    paying = false;
    form.hidden = false;
    success.hidden = true;
    error.textContent = "";
    status.textContent = "";
    document.querySelector("#checkout-title").textContent = course.days + " days · " + course.name;
    document.querySelector("#checkout-price").textContent = inr.format(course.price) + " · one payment";
    const submit = document.querySelector("#pay-button");
    if (keyOk) {
      submit.textContent = "Pay with Razorpay";
      submit.disabled = false;
    } else if (waNumber) {
      submit.textContent = "Continue on WhatsApp";
      submit.disabled = false;
    } else {
      submit.textContent = "Enrollment opens shortly";
      submit.disabled = true;
    }
    if (!dialog.open) dialog.showModal();
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!active || paying) return;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    if (name.length < 2) return showError("Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError("Please add a working email.");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) return showError("Please add a phone number Blessed Mind can reach.");
    showError("");

    if (!keyOk && waNumber) {
      openWhatsApp(active, { name, email, phone: digits, paymentId: "" });
      return;
    }
    if (!keyOk) return;

    paying = true;
    status.textContent = "Opening secure payment…";
    try {
      await loadRazorpay();
      const rzp = new window.Razorpay({
        key: key,
        amount: active.price * 100,
        currency: "INR",
        name: cfg.brand,
        description: cfg.course + " — " + active.name + " · " + active.days + " days",
        prefill: { name, email, contact: digits },
        notes: { course_id: active.id, course_name: active.name, days: String(active.days) },
        theme: { color: "#152824" },
        modal: {
          confirm_close: true,
          ondismiss() {
            paying = false;
            status.textContent = "";
          },
        },
        handler(response) {
          showSuccess(active, { name, email, phone: digits, paymentId: response.razorpay_payment_id });
          paying = false;
        },
      });
      rzp.on("payment.failed", (res) => {
        paying = false;
        status.textContent = "";
        showError((res.error && res.error.description) || "The payment did not go through. You can try again.");
      });
      rzp.open();
      status.textContent = "";
    } catch (err) {
      paying = false;
      status.textContent = "";
      showError("The payment window could not be reached. Check your connection and try again.");
    }
  });

  function showSuccess(course, person) {
    form.hidden = true;
    success.hidden = false;
    document.querySelector("#payment-id").textContent = person.paymentId || "Sent on WhatsApp";
    const send = document.querySelector("#send-wa");
    if (waNumber && person.paymentId) {
      send.hidden = false;
      send.onclick = () => openWhatsApp(course, person);
    } else {
      send.hidden = true;
    }
  }

  function openWhatsApp(course, person) {
    const lines = [
      "Namaste. I want to enrol in Do It Now.",
      "Course: " + course.name + " (" + course.days + " days)",
      "Name: " + person.name,
      "Email: " + person.email,
      "Phone: " + person.phone,
    ];
    if (person.paymentId) lines.push("Razorpay payment: " + person.paymentId);
    window.open("https://wa.me/" + waNumber + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  }

  function showError(message) {
    error.textContent = message;
  }

  function loadRazorpay() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Razorpay failed to load"));
      document.head.appendChild(script);
    });
  }

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }, { passive: true });

  const portrait = document.querySelector("#portrait img");
  if (portrait) {
    portrait.addEventListener("load", () => portrait.parentElement.classList.add("is-photo"));
  }

  if (location.hash.startsWith("#enroll-")) {
    const course = cfg.courses.find((item) => item.id === location.hash.slice(8));
    if (course) openCheckout(course);
  }

  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: cfg.course,
    description: "A meditation course for procrastination. Learn your pattern, find the triggers, and take the first small step.",
    provider: {
      "@type": "Organization",
      name: cfg.brand,
      founder: {
        "@type": "Person",
        name: cfg.founder.name,
        jobTitle: cfg.founder.role,
      },
    },
    offers: cfg.courses.map((course) => ({
      "@type": "Offer",
      name: course.name + " · " + course.days + " days",
      price: course.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    })),
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
