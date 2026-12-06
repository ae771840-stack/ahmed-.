(function () {
  "use strict";

  const data = window.STUDY_DATA;
  if (!data) {
    throw new Error("Study data is missing. Load data.js before script.js.");
  }

  const courseGrid = document.getElementById("course-grid");
  const dialog = document.getElementById("course-dialog");
  const detailPanel = document.getElementById("detail-panel");
  let activeSemester = 1;
  let activeCourse = null;
  let lastFocusedElement = null;
  let nextGpaRowId = 0;

  function makeCourseCard(course) {
    const article = document.createElement("article");
    article.className = "course-card";
    article.innerHTML = `
      <div class="course-card-top">
        <span class="course-icon ${course.color}" aria-hidden="true">${course.icon}</span>
        <span class="course-code">${course.code}</span>
      </div>
      <h3>${course.name}</h3>
      <p>${course.description}</p>
      <div class="course-topics">${course.topics.map(topic => `<span>${topic}</span>`).join("")}</div>
      <button class="course-open" type="button" aria-label="عرض موارد مقرر ${course.name}">عرض موارد المقرر <span aria-hidden="true">←</span></button>
    `;
    article.querySelector(".course-open").addEventListener("click", () => openCourse(course));
    return article;
  }

  function renderCourses(semester) {
    activeSemester = semester;
    const courses = data.courses.filter(course => course.semester === semester);
    courseGrid.replaceChildren(...courses.map(makeCourseCard));
    courseGrid.setAttribute("aria-labelledby", `semester-${semester}-tab`);
    document.querySelectorAll(".semester-tab").forEach(tab => {
      const selected = Number(tab.dataset.semester) === semester;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
  }

  function resourceSearchUrl(course, kind) {
    const terms = {
      lectures: `${course.name} محاضرات filetype:pdf`,
      sections: `${course.name} سكاشن تمارين PDF`,
      summaries: `${course.name} ملخصات`,
      playlists: `${course.name} شرح`
    };
    if (kind === "playlists") {
      return `https://www.youtube.com/results?search_query=${encodeURIComponent(terms[kind])}`;
    }
    return `https://www.google.com/search?q=${encodeURIComponent(terms[kind])}`;
  }

  function openCourse(course) {
    activeCourse = course;
    lastFocusedElement = document.activeElement;
    document.getElementById("dialog-course-title").textContent = course.name;
    document.getElementById("dialog-course-semester").textContent = `الفصل الدراسي ${course.semester === 1 ? "الأول" : "الثاني"} · ${course.code}`;
    document.getElementById("dialog-course-description").textContent = course.description;
    setDetailTab("lectures");
    dialog.showModal();
    dialog.querySelector(".dialog-close").focus();
  }

  function setDetailTab(kind) {
    const tab = document.querySelector(`[data-detail="${kind}"]`);
    document.querySelectorAll(".course-detail-tabs [role='tab']").forEach(item => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    const labels = {
      lectures: ["المحاضرات", "ابحث عن محاضرات ومواد تمهيدية لهذا المقرر."],
      sections: ["السكاشن", "ابحث عن تمارين وتطبيقات عملية مرتبطة بموضوعات المقرر."],
      summaries: ["الملخصات", "ابحث عن ملخصات تساعدك على المراجعة، ثم طابقها مع محاضراتك."],
      playlists: ["قوائم الفيديو", "استكشف شروحات مرئية تساعدك على فهم أساسيات المقرر."]
    };
    const [title, description] = labels[kind];
    detailPanel.setAttribute("aria-labelledby", `detail-tab-${kind}`);
    detailPanel.innerHTML = `
      <div class="resource-result-icon" aria-hidden="true">${kind === "playlists" ? "▷" : "↗"}</div>
      <div class="resource-result-copy"><strong>${title} — ${activeCourse.name}</strong><p>${description}</p>
      <a href="${resourceSearchUrl(activeCourse, kind)}" target="_blank" rel="noopener noreferrer">استكشف موارد ${title} <span aria-hidden="true">↗</span></a></div>
    `;
  }

  document.querySelectorAll(".semester-tab").forEach(tab => {
    tab.addEventListener("click", () => renderCourses(Number(tab.dataset.semester)));
    tab.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const next = activeSemester === 1 ? 2 : 1;
        renderCourses(next);
        document.getElementById(`semester-${next}-tab`).focus();
      }
    });
  });
  document.querySelectorAll(".course-detail-tabs [role='tab']").forEach(tab => {
    tab.addEventListener("click", () => setDetailTab(tab.dataset.detail));
    tab.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const tabs = Array.from(document.querySelectorAll(".course-detail-tabs [role='tab']"));
        const nextIndex = (tabs.indexOf(tab) + (event.key === "ArrowLeft" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        setDetailTab(tabs[nextIndex].dataset.detail);
      }
    });
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (lastFocusedElement) lastFocusedElement.focus();
  });

  function renderAnnouncements() {
    const list = document.getElementById("announcements-list");
    list.innerHTML = data.announcements.map(item => `
      <article class="announcement-card">
        <div class="announcement-meta"><span class="announcement-icon ${item.tone}" aria-hidden="true">${item.icon}</span><span>${item.tag}</span><time>${item.date}</time></div>
        <h3>${item.title}</h3><p>${item.text}</p>
      </article>
    `).join("");
  }

  function renderResources() {
    document.getElementById("resource-links").innerHTML = data.resources.map(resource => `
      <a class="resource-link" href="${resource.url}" target="_blank" rel="noopener noreferrer"><span><strong>${resource.title}</strong><small>${resource.detail}</small></span><span class="resource-arrow" aria-hidden="true">↗</span></a>
    `).join("");
  }

  function createGpaRow(name, hours, grade) {
    const rowId = `gpa-course-${++nextGpaRowId}`;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><label class="sr-only" for="${rowId}-name">اسم المقرر</label><input id="${rowId}-name" class="course-name-input" type="text" maxlength="50" placeholder="اسم المقرر" value="${name || ""}"></td>
      <td><label class="sr-only" for="${rowId}-hours">الساعات المعتمدة</label><input id="${rowId}-hours" class="credit-hours-input" type="number" min="0.5" max="30" step="0.5" inputmode="decimal" aria-label="الساعات المعتمدة" value="${hours || 3}"></td>
      <td><label class="sr-only" for="${rowId}-grade">التقدير</label><select id="${rowId}-grade" class="grade-input" aria-label="التقدير">${data.gradePoints.map(item => `<option value="${item.points}" ${item.label === grade ? "selected" : ""}>${item.label}</option>`).join("")}</select></td>
      <td><button class="remove-course-button" type="button" aria-label="حذف المقرر">×</button></td>
    `;
    row.querySelector(".remove-course-button").addEventListener("click", () => {
      if (document.querySelectorAll("#gpa-rows tr").length > 1) {
        row.remove();
        calculateGpa();
      } else {
        row.querySelector(".course-name-input").value = "";
        row.querySelector(".credit-hours-input").value = "3";
        row.querySelector(".grade-input").selectedIndex = 0;
        document.getElementById("gpa-feedback").textContent = "";
        calculateGpa();
      }
    });
    row.querySelectorAll("input, select").forEach(input => input.addEventListener("input", calculateGpa));
    return row;
  }

  function calculateGpa() {
    const rows = Array.from(document.querySelectorAll("#gpa-rows tr"));
    let weightedPoints = 0;
    let totalHours = 0;
    let invalid = false;
    rows.forEach(row => {
      const hoursInput = row.querySelector(".credit-hours-input");
      const hours = Number(hoursInput.value);
      const points = Number(row.querySelector(".grade-input").value);
      const valid = hoursInput.value !== "" && Number.isFinite(hours) && hours >= 0.5 && hours <= 30;
      hoursInput.setAttribute("aria-invalid", String(!valid));
      if (!valid) {
        invalid = true;
        return;
      }
      totalHours += hours;
      weightedPoints += points * hours;
    });
    const result = document.getElementById("gpa-result");
    const feedback = document.getElementById("gpa-feedback");
    const progress = document.getElementById("gpa-progress");
    if (invalid || totalHours === 0) {
      result.innerHTML = `—<small> / 4.00</small>`;
      progress.style.width = "0%";
      feedback.textContent = invalid ? "أدخل ساعات معتمدة بين 0.5 و30 لكل مقرر." : "أضف مقرراً واحداً على الأقل لحساب المعدل.";
      return;
    }
    const gpa = weightedPoints / totalHours;
    result.innerHTML = `${gpa.toFixed(2)}<small> / 4.00</small>`;
    progress.style.width = `${(gpa / 4) * 100}%`;
    feedback.textContent = `مجموع الساعات المحتسبة: ${totalHours}`;
  }

  document.getElementById("add-gpa-course").addEventListener("click", () => {
    const row = createGpaRow("", 3, "A");
    document.getElementById("gpa-rows").appendChild(row);
    row.querySelector(".course-name-input").focus();
    calculateGpa();
  });
  document.getElementById("calculate-gpa").addEventListener("click", calculateGpa);

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const light = theme === "light";
    const button = document.querySelector(".theme-toggle");
    button.setAttribute("aria-label", light ? "التبديل إلى الوضع الداكن" : "التبديل إلى الوضع الفاتح");
    button.querySelector(".theme-icon").textContent = light ? "☾" : "☀";
    try {
      localStorage.setItem("bidaya-theme", theme);
    } catch (error) {
      console.warn("Could not save the selected theme.", error);
    }
  }

  document.querySelector(".theme-toggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
  try {
    const savedTheme = localStorage.getItem("bidaya-theme");
    setTheme(savedTheme === "light" ? "light" : "dark");
  } catch (error) {
    setTheme("dark");
    console.warn("Could not read the saved theme.", error);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "فتح القائمة" : "إغلاق القائمة");
    primaryNav.classList.toggle("is-open", !expanded);
  });
  primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
    primaryNav.classList.remove("is-open");
  }));

  document.getElementById("course-count").textContent = data.courses.length;
  [1, 2].forEach(semester => {
    const count = data.courses.filter(course => course.semester === semester).length;
    document.getElementById(`semester-${semester}-count`).textContent = count;
  });
  document.getElementById("current-year").textContent = new Date().getFullYear();
  renderAnnouncements();
  renderResources();
  renderCourses(1);
  document.getElementById("gpa-rows").appendChild(createGpaRow("", 3, "A"));
  document.getElementById("gpa-rows").appendChild(createGpaRow("", 3, "B"));
  document.getElementById("gpa-rows").appendChild(createGpaRow("", 3, "C"));
  calculateGpa();
})();
