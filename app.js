(function () {
  const cfg = window.BLESSED;
  if (!cfg || !Array.isArray(cfg.courses)) return;

  function money(amount) {
    const paise = Math.round(Number(amount) * 100) % 100 !== 0;
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: paise ? 2 : 0,
      maximumFractionDigits: paise ? 2 : 0,
    }).format(amount);
  }

  function payable(course) {
    return course.selective ? course.applicationFee : course.price;
  }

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

  function hasPaymentLink(course) {
    return /^https:\/\/rzp\.io\/rzp\/[A-Za-z0-9]+$/.test(String(course && course.paymentLink || ""));
  }

  const payStep = document.querySelector("[data-pay-step]");
  if (payStep) {
    const linked = cfg.courses.filter(hasPaymentLink);
    payStep.textContent = keyOk
      ? "Pay once through Razorpay."
      : linked.length
        ? linked.map((course) => course.name + " pays " + money(course.price)).join(", ") + " on Razorpay. Other courses open here shortly."
        : waNumber
          ? "Write to blesssed Mind on WhatsApp to enrol."
          : "Enrollment opens here shortly.";
  }

  const contactPhone = String(cfg.contactPhone || "").trim();
  const contactTel = String(cfg.contactTel || "").replace(/\s/g, "") ||
    (contactPhone ? "tel:+" + contactPhone.replace(/\D/g, "") : "");

  const telHref = contactTel
    ? contactTel.startsWith("tel:")
      ? contactTel
      : "tel:" + contactTel.replace(/^tel:/, "")
    : "";

  document.querySelectorAll("[data-contact-phone]").forEach((el) => {
    if (!contactPhone) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    if (el.tagName === "A" && telHref) el.href = telHref;
  });

  document.querySelectorAll("[data-contact-fill]").forEach((el) => {
    if (!contactPhone) return;
    el.textContent = contactPhone;
  });

  const footerWa = document.querySelector("#footer-wa");
  if (footerWa && waNumber) {
    footerWa.hidden = false;
    footerWa.href = "https://wa.me/" + waNumber;
  }

  const grid = document.querySelector("#course-grid");

  cfg.courses.forEach((course) => {
    const card = document.createElement("article");
    card.className = "course" + (course.selective ? " course--select" : "");
    card.id = "course-" + course.id;
    card.dataset.pace = course.lane;
    if (course.also) card.dataset.also = course.also;
    const points = course.includes.slice(0, 3);
    card.innerHTML =
      "<p class='card-kicker'>" +
      escapeHtml(course.format) +
      (course.tag ? "<span class='course-tag'>" + escapeHtml(course.tag) + "</span>" : "") +
      "</p><div class='days-row'><span class='days'>" +
      course.days +
      "</span><span class='days-unit'>" +
      escapeHtml(course.unit) +
      "</span></div><h3>" +
      escapeHtml(course.name) +
      "</h3>" +
      (course.seats ? "<p class='seats'>" + escapeHtml(course.seats) + "</p>" : "") +
      "<p class='summary'>" +
      escapeHtml(course.summary) +
      "</p><ul>" +
      points.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") +
      "</ul><p class='price-line'><span class='price'>" +
      money(course.price) +
      "</span>" +
      (course.actual ? "<s class='price-actual'>" + money(course.actual) + "</s>" : "") +
      "</p>" +
      (course.priceNote ? "<p class='price-note'>" + escapeHtml(course.priceNote) + "</p>" : "") +
      "<p class='minutes'>" +
      escapeHtml(course.minutes) +
      "</p>" +
      (course.paymentButtonId
        ? ""
        : "<button class='btn light enroll' type='button'>" + escapeHtml(course.button || "Enroll & pay") + "</button>");
    if (course.paymentButtonId) mountRazorpayButton(card, course.paymentButtonId);
    else card.querySelector(".enroll").addEventListener("click", () => startPayment(course));
    grid.appendChild(card);
  });

  document.querySelectorAll("#course-filters button").forEach((button) => {
    button.addEventListener("click", () => {
      const pace = button.getAttribute("data-pace");
      document.querySelectorAll("#course-filters button").forEach((item) => {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      grid.querySelectorAll(".course").forEach((card) => {
        const lanes = (card.dataset.pace + " " + (card.dataset.also || "")).trim().split(/\s+/);
        card.hidden = pace !== "all" && !lanes.includes(pace);
      });
    });
  });

  const questions = [
    {
      prompt: "What are you looking for?",
      options: [
        { id: "look", label: "I want to understand my pattern before I commit." },
        { id: "week", label: "I am ready for a first week of practice." },
        { id: "adapt", label: "I want 30 days to adapt the practice." },
        { id: "serious", label: "I am a serious practitioner and want 45 days." },
      ],
    },
    {
      prompt: "How do you want to practise?",
      options: [
        { id: "group", label: "With a group." },
        { id: "personal", label: "Personally, one to one." },
        { id: "inperson", label: "The selective 45-day personal year." },
        { id: "either", label: "I am not sure yet." },
      ],
    },
    {
      prompt: "Have you finished a Do It Now course with full attendance? The overview session does not count.",
      options: [
        { id: "no", label: "No. I have not finished one yet." },
        { id: "yes", label: "Yes. I completed one with full attendance." },
      ],
    },
  ];

  const chooser = document.querySelector("#chooser");
  let step = 0;
  const picked = [];

  function courseById(id) {
    return cfg.courses.find((course) => course.id === id);
  }

  function recommend() {
    const want = questions[0].options[picked[0]].id;
    const how = questions[1].options[picked[1]].id;
    const done = questions[2].options[picked[2]].id;
    if (want === "look") return { course: courseById("overview") };
    if (want === "week") return { course: courseById("intro") };
    if (want === "adapt") {
      return { course: courseById(how === "personal" ? "adapt-personal" : "adapt-group") };
    }
    if (want === "serious" && (how === "inperson" || how === "personal")) {
      if (done !== "yes") {
        return {
          course: courseById("intro"),
          blocked:
            "The 45-day in-person course does not take an application until you have finished one full course with full attendance. The overview session does not count. Begin with the 7-day introductory course.",
        };
      }
      return { course: courseById("serious-personal") };
    }
    return { course: courseById("serious-group") };
  }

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
    const pick = recommend();
    const best = pick.course;
    const lengthLabel = best.unit === "session" ? "1 session" : best.days + " days";
    chooser.innerHTML = "";
    const result = document.createElement("div");
    result.className = "result";
    result.innerHTML =
      "<p class='progress'>" +
      (pick.blocked ? "Not yet" : "A course that fits these answers") +
      "</p><h3>" +
      lengthLabel +
      " · " +
      escapeHtml(best.name) +
      " · " +
      escapeHtml(best.format) +
      "</h3><p>" +
      escapeHtml(pick.blocked || best.summary) +
      "</p><p class='price-line'><span class='price'>" +
      money(best.price) +
      "</span>" +
      (best.actual ? "<s class='price-actual'>" + money(best.actual) + "</s>" : "") +
      (best.selective ? "<span class='price-note'>Course fee if admitted. Apply with " + money(best.applicationFee) + ".</span>" : "") +
      "</p>";
    const enroll = document.createElement("button");
    enroll.className = "btn";
    enroll.type = "button";
    enroll.textContent = best.selective ? "Apply" : hasPaymentLink(best) ? "Pay " + money(best.price) : "Enroll in " + best.name;
    if (best.paymentButtonId) mountRazorpayButton(result, best.paymentButtonId);
    else enroll.addEventListener("click", () => startPayment(best));
    const again = document.createElement("button");
    again.className = "back";
    again.type = "button";
    again.textContent = "Answer again";
    again.addEventListener("click", () => {
      step = 0;
      picked.length = 0;
      renderChooser();
    });
    if (!best.paymentButtonId) result.append(enroll);
    result.append(again);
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

  function mountRazorpayButton(parent, buttonId) {
    if (!/^pl_[A-Za-z0-9]+$/.test(String(buttonId || ""))) return;
    const form = document.createElement("form");
    form.className = "razorpay-button";
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.async = true;
    script.setAttribute("data-payment_button_id", buttonId);
    form.appendChild(script);
    parent.appendChild(form);
  }

  function startPayment(course) {
    if (hasPaymentLink(course)) {
      window.location.assign(course.paymentLink);
      return;
    }
    openCheckout(course);
  }

  function openCheckout(course) {
    active = course;
    paying = false;
    form.hidden = false;
    success.hidden = true;
    error.textContent = "";
    status.textContent = "";
    const lengthLabel = course.unit === "session" ? "1 session" : course.days + " days";
    document.querySelector("#checkout-title").textContent =
      lengthLabel + " · " + course.name + " · " + course.format;
    document.querySelector("#checkout-price").textContent = course.selective
      ? money(course.applicationFee) +
        " · application fee. This does not reserve a seat. If you are admitted, the course fee is " +
        money(course.price) +
        "."
      : money(course.price) + " · one payment";
    const submit = document.querySelector("#pay-button");
    if (keyOk) {
      submit.textContent = course.selective ? "Pay the application fee" : "Pay with Razorpay";
      submit.disabled = false;
    } else if (waNumber) {
      submit.textContent = "Continue on WhatsApp";
      submit.disabled = false;
    } else {
      submit.textContent = course.selective ? "Application opens shortly" : "Enrollment opens shortly";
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
    if (digits.length < 8) return showError("Please add a phone number blesssed Mind can reach.");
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
        amount: Math.round(payable(active) * 100),
        currency: "INR",
        name: cfg.brand,
        description:
          cfg.course +
          " — " +
          active.name +
          " · " +
          active.format +
          (active.selective ? " · application fee" : " · " + active.days + " " + active.unit),
        prefill: { name, email, contact: digits },
        notes: {
          course_id: active.id,
          course_name: active.name,
          format: active.format,
          application: active.selective ? "yes" : "no",
        },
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
    const note = document.querySelector("#success-copy");
    if (note) {
      note.textContent = course.selective
        ? "This reference is for the application fee only. It is not admission. blesssed Mind will read your questionnaire, your practice, and the interview before any place is offered."
        : "Keep this reference. blesssed Mind matches it in Razorpay before the course begins.";
    }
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
      course.selective
        ? "Namaste. I am applying for the 45-day in-person course. I understand the fee does not reserve a seat."
        : "Namaste. I want to enrol in Do It Now.",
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
    if (course) startPayment(course);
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
