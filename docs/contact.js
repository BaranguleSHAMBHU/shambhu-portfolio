(() => {
  "use strict";

  const root = document.querySelector("footer#contact .wrap");

  if (!root || document.getElementById("sb-contact")) return;

  const heading = root.querySelector("h2");
  const intro = root.querySelector("p");
  const actions = root.querySelector(".buttons");

  if (!heading || !intro || !actions) return;

  // ==========================================
  // CONTACT SECTION STYLING
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `

    #contact {
        padding-top: clamp(42px, 6vw, 92px);
    }

    #sb-contact {
        display: grid;
        grid-template-columns: 0.85fr 1.15fr;
        gap: clamp(30px, 5vw, 80px);
        align-items: center;
    }

    #sb-contact > * {
        min-width: 0;
    }

    #sb-contact h2 {
        font-size: clamp(64px, 7.75vw, 115px);
        line-height: 1.03;
        letter-spacing: -0.075em;
        margin-bottom: 22px;
    }

    #sb-contact p {
        max-width: 390px;
        margin: 20px 0 25px;
        line-height: 1.55;
        font-size: 18px;
    }

    #sb-contact .buttons {
        gap: 8px;
    }

    #sb-contact .email {
        font-size: clamp(16px, 1.6vw, 23px);
        text-underline-offset: 5px;
        overflow-wrap: anywhere;
    }

    #sb-contact #copy {
        padding: 8px;
    }

    #sb-contact .buttons b:empty {
        display: none;
    }

    /* Social links */

    #sb-contact .sb-links {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
        margin-top: 18px;
        font-weight: 700;
        font-size: 16px;
    }

    #sb-contact .sb-links a {
        text-decoration: underline;
        text-underline-offset: 4px;
        transition: color 0.25s ease;
    }

    #sb-contact .sb-links a:hover {
        color: white;
    }

    /* Availability indicator */

    #sb-contact .sb-local {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 24px;
        font-size: 15px;
        font-weight: 700;
    }

    #sb-contact .sb-local::before {
        content: "";
        width: 9px;
        height: 9px;
        background: #171717;
        border-radius: 50%;
        animation: sbPulse 2s infinite;
    }

    @keyframes sbPulse {
        0% {
            box-shadow: 0 0 0 0 rgba(0,0,0,0.25);
        }
        70% {
            box-shadow: 0 0 0 9px rgba(0,0,0,0);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(0,0,0,0);
        }
    }

    /* Contact form container */

    #sb-contact form {
        background: #faf9f5;
        color: #171717;
        padding: clamp(22px, 3vw, 40px);
        border: 1.5px solid #171717;
        border-radius: 21px;
        box-shadow: 5px 6px 0 #171717;
    }

    #sb-contact .sb-form-title {
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.05em;
        margin-bottom: 25px;
    }

    #sb-contact .sb-form-title span {
        color: #ff5014;
    }

    #sb-contact .sb-fields {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px 16px;
    }

    #sb-contact label {
        display: block;
        min-width: 0;
        font-size: 15px;
        font-weight: 700;
    }

    #sb-contact label span {
        font-weight: 400;
        color: #5b5852;
        font-size: 14px;
    }

    #sb-contact .sb-wide {
        grid-column: 1 / -1;
    }

    /* Input fields */

    #sb-contact input,
    #sb-contact textarea,
    #sb-contact select {
        box-sizing: border-box;
        font: 400 16px/1.45 DM, Arial, sans-serif;
        background: #ffffff;
        color: #171717;
        width: 100%;
        min-width: 0;
        border: 1px solid #c9c8c2;
        border-radius: 9px;
        padding: 13px 14px;
        margin-top: 7px;
        transition: border-color 0.2s ease,
                    box-shadow 0.2s ease;
    }

    #sb-contact input::placeholder,
    #sb-contact textarea::placeholder {
        color: #858585;
        font-size: 15px;
    }

    #sb-contact input:hover,
    #sb-contact textarea:hover,
    #sb-contact select:hover {
        border-color: #777;
    }

    #sb-contact input:focus,
    #sb-contact textarea:focus,
    #sb-contact select:focus {
        outline: none;
        border-color: #ff5014;
        box-shadow: 0 0 0 3px rgba(255,80,20,0.16);
    }

    #sb-contact select {
        appearance: none;
        cursor: pointer;
        padding-right: 35px;
        background-color: white;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3 6l5 5 5-5' fill='none' stroke='%23171717' stroke-width='2'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 14px center;
        background-size: 16px;
    }

    #sb-contact textarea {
        min-height: 130px;
        resize: vertical;
        display: block;
    }

    /* Submit button */

    #sb-contact .sb-submit {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background: #161616;
        color: white;
        font: 700 17px DM, Arial, sans-serif;
        width: 100%;
        border-radius: 10px;
        padding: 17px;
        cursor: pointer;
        border: 1px solid #161616;
        transition: transform 0.2s ease,
                    background 0.2s ease,
                    box-shadow 0.2s ease;
    }

    #sb-contact .sb-submit:hover {
        background: #303030;
        transform: translateY(-3px);
        box-shadow: 0 5px 0 #ff5014;
    }

    #sb-contact .sb-submit:active {
        transform: translateY(0);
        box-shadow: none;
    }

    #sb-contact .sb-submit:disabled {
        cursor: wait;
        opacity: 0.78;
        transform: none;
        box-shadow: none;
    }

    #sb-contact .sb-submit:disabled::before {
        content: "";
        width: 16px;
        height: 16px;
        border: 2px solid #ffffff60;
        border-top-color: white;
        border-radius: 50%;
        animation: sbSpin 0.8s linear infinite;
    }

    @keyframes sbSpin {
        to {
            transform: rotate(360deg);
        }
    }

    /* Privacy note */

    #sb-contact .sb-note {
        font-size: 13px;
        color: #595754;
        line-height: 1.5;
        margin: 16px 0;
    }

    /* Success and error messages */

    #sb-contact .sb-status:not(:empty) {
        margin-top: 16px;
        padding: 14px;
        border-radius: 9px;
        background: #fff0ec;
        color: #8c2913;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.5;
        animation: sbIn 0.3s ease-out;
    }

    #sb-contact .sb-status.sent:not(:empty) {
        color: #17613d;
        background: #e3f6e9;
        border: 1px solid #b2dfbf;
    }

    #sb-contact .sb-status.sent:not(:empty)::before {
        content: "✓";
        margin-right: 8px;
        font-weight: 700;
    }

    @keyframes sbIn {
        from {
            transform: translateY(8px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    /* Tablet responsiveness */

    @media (max-width: 960px) {

        #sb-contact {
            grid-template-columns: 1fr;
            gap: 38px;
        }

        #sb-contact p {
            max-width: 540px;
        }

    }

    /* Mobile responsiveness */

    @media (max-width: 600px) {

        #sb-contact .sb-fields {
            grid-template-columns: 1fr;
            gap: 15px;
        }

        #sb-contact form {
            padding: 20px;
            box-shadow: 3px 4px 0 #171717;
            border-radius: 16px;
        }

        #sb-contact h2 {
            font-size: clamp(52px, 14vw, 76px);
        }

        #sb-contact .sb-form-title {
            font-size: 26px;
        }

        #sb-contact p {
            font-size: 16px;
        }

        #sb-contact .sb-submit {
            font-size: 16px;
        }

        #sb-contact .email {
            font-size: 17px;
        }

    }

    /* Accessibility */

    @media (prefers-reduced-motion: reduce) {

        #sb-contact *,
        #sb-contact *::before {
            animation: none !important;
            transition: none !important;
        }

    }

    `;

  document.head.appendChild(style);

  // ==========================================
  // CONTACT SECTION HTML
  // ==========================================

  const block = document.createElement("div");

  block.id = "sb-contact";

  block.innerHTML = `

        <div class="sb-intro">

            <div class="sb-local">
                Open to work · Pune, India
            </div>

            <div class="sb-links">

                <a
                    href="https://www.linkedin.com/in/shambhu7171/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    LinkedIn
                </a>

                <a
                    href="https://github.com/BaranguleSHAMBHU"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    GitHub
                </a>

            </div>

        </div>

        <form
            id="portfolioContactForm"
            action="https://formspree.io/f/xyejdoyy"
            method="POST"
            aria-label="Contact Shambhu"
        >

            <div class="sb-form-title">
                Send a message<span>.</span>
            </div>

            <input
                type="hidden"
                name="subject"
                value="New message from shambhubarangule.me"
            >

            <input
                type="text"
                name="_gotcha"
                tabindex="-1"
                autocomplete="off"
                hidden
            >

            <div class="sb-fields">

                <label>
                    Full name

                    <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        autocomplete="name"
                        maxlength="100"
                        required
                    >
                </label>

                <label>
                    Email address

                    <input
                        type="email"
                        name="email"
                        placeholder="name@company.com"
                        autocomplete="email"
                        maxlength="254"
                        required
                    >
                </label>

                <label class="sb-wide">

                    Company or organization
                    <span>(optional)</span>

                    <input
                        type="text"
                        name="company"
                        placeholder="Company name"
                        autocomplete="organization"
                        maxlength="140"
                    >

                </label>

                <label class="sb-wide">

                    What would you like to discuss?

                    <select name="topic" required>

                        <option value="">
                            Select a topic
                        </option>

                        <option value="Full-time opportunity">
                            Full-time opportunity
                        </option>

                        <option value="Internship opportunity">
                            Internship opportunity
                        </option>

                        <option value="Freelance project">
                            Freelance project
                        </option>

                        <option value="Research collaboration">
                            Research collaboration
                        </option>

                        <option value="Open-source collaboration">
                            Open-source collaboration
                        </option>

                        <option value="General enquiry">
                            General enquiry
                        </option>

                    </select>

                </label>

                <label class="sb-wide">

                    Your message

                    <textarea
                        name="message"
                        rows="5"
                        maxlength="4000"
                        placeholder="Tell me about the role, project or idea you have in mind."
                        required
                    ></textarea>

                </label>

            </div>

            <div class="sb-note">
                Formspree processes your message and contact
                details so I can reply.
            </div>

            <button
                class="sb-submit"
                type="submit"
            >
                Send Message
            </button>

            <div
                class="sb-status"
                role="status"
                aria-live="polite"
            ></div>

        </form>

    `;

  // ==========================================
  // PRESERVE EXISTING PORTFOLIO ELEMENTS
  // ==========================================

  heading.before(block);

  intro.textContent =
    "Have an opportunity, a project idea or something interesting to discuss? Send me a message. I'd love to hear from you.";

  block.querySelector(".sb-links").before(heading, intro, actions);

  // ==========================================
  // FORMSPREE INTEGRATION
  // ==========================================

  const form = block.querySelector("form");

  const sendButton = form.querySelector(".sb-submit");

  const status = form.querySelector(".sb-status");

  // Clear previous validation messages

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");

    if (!sendButton.disabled) {
      status.textContent = "";
      status.classList.remove("sent");
    }
  });

  // ==========================================
  // FORM SUBMISSION
  // ==========================================

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions

    if (sendButton.disabled) return;

    const nameField = form.elements.namedItem("name");

    const messageField = form.elements.namedItem("message");

    // Prevent empty spaces as input

    for (const field of [nameField, messageField]) {
      if (!field.value.trim()) {
        field.setCustomValidity("Please enter valid text.");

        field.reportValidity();

        return;
      }
    }

    const formData = new FormData(form);

    // Basic spam protection

    if (formData.get("_gotcha")) return;

    // Loading state

    status.classList.remove("sent");
    status.textContent = "";

    sendButton.disabled = true;
    sendButton.textContent = "Sending message...";

    const fields = form.querySelectorAll(
      ".sb-fields input, .sb-fields select, .sb-fields textarea",
    );

    fields.forEach((field) => {
      field.disabled = true;
    });

    // Stop waiting after 20 seconds

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 20000);

    try {
      const response = await fetch(form.action, {
        method: "POST",

        body: formData,

        headers: {
          Accept: "application/json",
        },

        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      const result = await response.json();

      if (result.errors?.length || result.ok === false) {
        throw new Error("Submission rejected");
      }

      // Successful submission

      form.reset();

      status.classList.add("sent");

      status.textContent =
        "Message sent successfully! Thanks for reaching out. I'll get back to you soon.";
    } catch (error) {
      // Preserve message if submission fails

      status.classList.remove("sent");

      status.textContent =
        "Couldn't confirm delivery. Your message is still here. Please try again or contact me directly by email.";
    } finally {
      clearTimeout(timeout);

      fields.forEach((field) => {
        field.disabled = false;
      });

      sendButton.disabled = false;

      sendButton.textContent = "Send Message";
    }
  });
})();
