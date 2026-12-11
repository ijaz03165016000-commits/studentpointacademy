/* ==========================================================
   New Courses Showcase + Promotional Popup Ad + Quick Seat Booking
   Courses: Advanced Spoken English, Basic Spoken English, Sublimation Printing
   • Smooth spring-animated popup ad (shown once per visit, re-openable anytime)
   • Interactive course selector switches artwork + description live
   • Quick Seat-Booking form saves to Firebase /admin/ via `spa:form`
     AND opens Business WhatsApp (0316-9334525) with a ready-to-send seat booking message
   ========================================================== */

const WA_NUM = "923169334525";
const SEEN_KEY = "spa_new_courses_seen_v1";

export const NEW_COURSES = {
  basic: {
    id: "basic",
    name: "Spoken English Basic",
    tag: "Beginner Friendly",
    audience: "For beginners and learners with limited speaking practice",
    short: "Everyday conversation, introductions, useful vocabulary, pronunciation & paired practice.",
    img: "assets/img/courses/basic-spoken-english.webp",
    color: "#0891B2",
    bg: "#ECFEFF"
  },
  advanced: {
    id: "advanced",
    name: "Spoken English Advance",
    tag: "Intermediate → Fluent",
    audience: "For learners who can already hold a basic conversation",
    short: "Group discussions, presentations, mock interviews & fluent academic/professional speaking.",
    img: "assets/img/courses/advanced-spoken-english.webp",
    color: "#D97706",
    bg: "#FFFBEB"
  },
  sublimation: {
    id: "sublimation",
    name: "Sublimation Printing",
    tag: "Female Learners 16+",
    audience: "For female learners aged 16 and above",
    short: "Artwork sizing, coated mugs & polyester blanks, supervised heat-press practice & costing.",
    img: "assets/img/courses/sublimation-printing.webp",
    color: "#E11D48",
    bg: "#FFF1F2"
  }
};

function quickWaUrl(courseName, { name = "", phone = "", mode = "", slot = "" } = {}) {
  const lines = [
    `Assalam o Alaikum, I want to book a seat for *${courseName}* at Student Point Academy, Mirpur AJK.`,
    name && `Name: ${name}`,
    phone && `WhatsApp: ${phone}`,
    mode && `Preferred Mode: ${mode}`,
    slot && `Preferred Timing: ${slot}`,
    "Please share the fee, course duration, and next batch schedule."
  ].filter(Boolean).join("\n");
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(lines)}`;
}

let activeDialog = null;

function closeDialogSmooth(dlg) {
  if (!dlg || !dlg.open || dlg.classList.contains("is-closing")) return;
  dlg.classList.add("is-closing");
  setTimeout(() => {
    try { dlg.close(); } catch {}
    dlg.remove();
    if (activeDialog === dlg) activeDialog = null;
  }, 210);
}

/**
 * Opens the Promotional Ad & Quick Seat-Booking Popup.
 * @param {object} opts
 * @param {string|null} opts.courseId  Pre-selected course ("advanced" | "basic" | "sublimation") or null for promo banner view
 * @param {boolean} opts.isAuto        True when auto-launched on first visit
 */
export function openNewCoursesPopup({ courseId = null, isAuto = false } = {}) {
  if (document.querySelector("dialog[open]")) return;

  let selectedId = courseId && NEW_COURSES[courseId] ? courseId : "basic";

  const dlg = document.createElement("dialog");
  dlg.className = "nc-pop";
  dlg.id = "newCoursesPop";
  dlg.setAttribute("aria-labelledby", "ncPopTitle");

  const c = NEW_COURSES[selectedId];

  dlg.innerHTML = `
    <div class="nc-pop__shell">
      <button type="button" class="nc-pop__close" aria-label="Close popup">&times;</button>
      <div class="nc-pop__visual">
        <span class="nc-pop__tag" id="ncPopTag">${c.tag}</span>
        <img id="ncPopImg" src="${c.img}" alt="${c.name}" />
      </div>
      <div class="nc-pop__content">
        <div class="nc-pop__kicker"><i class="fas fa-star"></i> ${isAuto ? "New Admissions Open · Mirpur AJK" : "Quick Seat Booking"}</div>
        <h2 class="nc-pop__title" id="ncPopTitle">${isAuto ? "Spoken English / Sublimation Printing Courses" : "Book Your Seat in 30 Seconds"}</h2>
        <div class="nc-pop__perks">
          <span><i class="fas fa-check-circle"></i> Expert Female Tutor</span>
          <span><i class="fas fa-check-circle"></i> Decent Environment (Females &amp; Males)</span>
          <span><i class="fas fa-gift"></i> 1 Month FREE Consultation</span>
        </div>
        <p class="nc-pop__note" id="ncPopNote">${c.short}</p>

        <div class="nc-pop__pills" role="radiogroup" aria-label="Choose a course">
          ${Object.values(NEW_COURSES).map((item) => `
            <button type="button" class="nc-pick${item.id === selectedId ? " is-selected" : ""}"
              role="radio" aria-checked="${item.id === selectedId}"
              data-pick="${item.id}" style="--pick-c:${item.color};--pick-bg:${item.bg}">
              <span class="nc-pick__left">
                <b>${item.name}</b>
                <span>${item.audience}</span>
              </span>
              <span class="nc-pick__dot" aria-hidden="true"></span>
            </button>
          `).join("")}
        </div>

        <form class="nc-qform" id="ncSeatForm" novalidate>
          <div class="nc-qform__row">
            <div>
              <label for="ncName">Student Name *</label>
              <input id="ncName" name="name" type="text" maxlength="60" placeholder="e.g. Ayesha / Ali" autocomplete="name" required />
            </div>
            <div>
              <label for="ncPhone">WhatsApp Number *</label>
              <input id="ncPhone" name="phone" type="tel" placeholder="03XX-XXXXXXX" autocomplete="tel" required />
            </div>
          </div>
          <div class="nc-qform__row">
            <div>
              <label for="ncMode">Class Preference</label>
              <select id="ncMode" name="mode">
                <option value="Physical (Campus)">Physical (Campus)</option>
                <option value="Online Class">Online Class</option>
                <option value="Flexible / Ask Us">Flexible / Ask Us</option>
              </select>
            </div>
            <div>
              <label for="ncSlot">Preferred Timing</label>
              <select id="ncSlot" name="slot">
                <option value="Any available batch">Any available batch</option>
                <option value="4:00 PM – 5:00 PM">4:00 PM – 5:00 PM</option>
                <option value="5:00 PM – 6:00 PM">5:00 PM – 6:00 PM</option>
                <option value="6:00 PM – 7:00 PM">6:00 PM – 7:00 PM</option>
                <option value="7:00 PM – 8:00 PM">7:00 PM – 8:00 PM</option>
              </select>
            </div>
          </div>
          <p class="nc-qform__err" id="ncErr" role="alert"></p>
          <p class="nc-qform__ok" id="ncOk" hidden></p>
          <button type="submit" class="nc-qform__submit" id="ncSubmit">
            <i class="fab fa-whatsapp"></i> <span id="ncSubmitTxt">Book Seat for ${c.name}</span>
          </button>
        </form>

        <div class="nc-pop__foot">
          <a id="ncDirectWa" href="${quickWaUrl(c.name)}" target="_blank" rel="noopener">
            <i class="fab fa-whatsapp"></i> Quick message without form →
          </a>
          <button type="button" class="nc-pop__skip" id="ncSeeDetails">View full details ↓</button>
        </div>
      </div>
    </div>
  `;

  document.body.append(dlg);
  activeDialog = dlg;

  const imgEl = dlg.querySelector("#ncPopImg");
  const tagEl = dlg.querySelector("#ncPopTag");
  const noteEl = dlg.querySelector("#ncPopNote");
  const submitTxt = dlg.querySelector("#ncSubmitTxt");
  const directWa = dlg.querySelector("#ncDirectWa");
  const errEl = dlg.querySelector("#ncErr");
  const okEl = dlg.querySelector("#ncOk");
  const modeSel = dlg.querySelector("#ncMode");

  function selectCourse(id, updateImage = true) {
    const course = NEW_COURSES[id];
    if (!course) return;
    selectedId = id;
    dlg.querySelectorAll(".nc-pick").forEach((btn) => {
      const active = btn.dataset.pick === id;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-checked", String(active));
    });
    noteEl.style.opacity = "0";
    setTimeout(() => {
      noteEl.textContent = course.short;
      noteEl.style.opacity = "1";
    }, 120);
    submitTxt.textContent = `Book Seat for ${course.name}`;
    directWa.href = quickWaUrl(course.name);
    if (id === "sublimation") modeSel.value = "Physical (Campus)";
    if (updateImage) {
      tagEl.textContent = course.tag;
      imgEl.style.opacity = "0.35";
      setTimeout(() => {
        imgEl.src = course.img;
        imgEl.alt = course.name;
        imgEl.style.opacity = "1";
      }, 130);
    }
  }

  dlg.querySelectorAll(".nc-pick").forEach((btn) => {
    btn.addEventListener("click", () => selectCourse(btn.dataset.pick, true));
  });

  dlg.querySelector(".nc-pop__close").addEventListener("click", () => closeDialogSmooth(dlg));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDialogSmooth(dlg); });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeDialogSmooth(dlg); });

  dlg.querySelector("#ncSeeDetails").addEventListener("click", () => {
    closeDialogSmooth(dlg);
    const sec = document.getElementById("new-courses");
    if (sec) setTimeout(() => sec.scrollIntoView({ behavior: "smooth", block: "start" }), 220);
  });

  dlg.querySelector("#ncSeatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    errEl.textContent = "";
    okEl.hidden = true;
    const name = dlg.querySelector("#ncName").value.trim();
    const phone = dlg.querySelector("#ncPhone").value.trim();
    const mode = modeSel.value;
    const slot = dlg.querySelector("#ncSlot").value;
    const course = NEW_COURSES[selectedId];

    if (name.length < 2) {
      errEl.textContent = "Please enter the student's name.";
      dlg.querySelector("#ncName").focus();
      return;
    }
    if (!/^(\+92|0092|0)3\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
      errEl.textContent = "Please enter a valid WhatsApp number (e.g. 0316-9334525).";
      dlg.querySelector("#ncPhone").focus();
      return;
    }

    // Save seat booking to Firebase /admin/ via existing spa:form pipeline
    window.dispatchEvent(new CustomEvent("spa:form", {
      detail: {
        data: {
          type: "demo",
          studentName: name,
          phone,
          subject: `${course.name} (Seat Booking)`,
          mode,
          slot,
          message: `Quick seat booking from New Courses ${isAuto ? "Popup Ad" : "Section"}`
        }
      }
    }));

    window.open(quickWaUrl(course.name, { name, phone, mode, slot }), "_blank", "noopener");
    okEl.textContent = `WhatsApp opened for ${course.name} — press Send to confirm your seat!`;
    okEl.hidden = false;
  });

  dlg.showModal();
  try { sessionStorage.setItem(SEEN_KEY, "1"); } catch {}
}

export function initNewCourses() {
  const sec = document.getElementById("new-courses");
  if (!sec) return;

  // Category filter tabs
  const tabs = sec.querySelectorAll(".nc-tab");
  const cards = sec.querySelectorAll(".nc-card");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.ncFilter;
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-pressed", String(t === tab));
      });
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.ncCat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.style.opacity = "0";
          card.style.transform = "translateY(14px)";
          requestAnimationFrame(() => {
            card.style.opacity = "";
            card.style.transform = "";
          });
        }
      });
    });
  });

  // "Book a Seat" buttons on each card & footer bar
  sec.querySelectorAll("[data-book-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.bookCourse;
      openNewCoursesPopup({ courseId: id === "promo" ? null : id, isAuto: id === "promo" });
    });
  });

  // One-time promotional popup ad on first visit (2.4s delay)
  let seen = false;
  try { seen = !!sessionStorage.getItem(SEEN_KEY); } catch {}
  if (!seen) {
    setTimeout(() => {
      openNewCoursesPopup({ courseId: null, isAuto: true });
    }, 2400);
  }
}
