import {
  bio,
  news,
  events,
  publications,
  researchExperience,
  teaching,
  teachingIntro,
  me,
} from "./user-data/data.js?v=20261128j";

function populateBio(items, id) {
  const el = document.getElementById(id);
  if (!el) return;
  items.forEach((item) => {
    const p = document.createElement("p");
    p.innerHTML = item;
    el.appendChild(p);
  });
}

function formatCoauthors(authors) {
  const others = (authors || []).filter((name) => name !== me);
  if (!others.length) return "";
  if (others.length === 1) return `with ${others[0]}`;
  return `with ${others.slice(0, -1).join(", ")} and ${others[others.length - 1]}`;
}

function renderPublicationEntries(container, items) {
  if (!container || !items.length) return;
  items.forEach((item) => {
    const { authors, title, status, description, links, citation, pdf, image, abstract } = item;
    const entry = document.createElement("article");
    entry.className = "pub-card";

    // Left column: thumbnail (kept as an empty column when there is no image, so titles line up)
    const figure = document.createElement("div");
    figure.className = "pub-card__figure";
    if (image) {
      const img = document.createElement("img");
      img.src = image;
      img.alt = `Figure from: ${title}`;
      img.loading = "lazy";
      if (pdf) {
        const imgLink = document.createElement("a");
        imgLink.href = pdf;
        imgLink.target = "_blank";
        imgLink.rel = "noopener";
        imgLink.appendChild(img);
        figure.appendChild(imgLink);
      } else {
        figure.appendChild(img);
      }
    } else {
      figure.classList.add("pub-card__figure--empty");
    }
    entry.appendChild(figure);

    const body = document.createElement("div");
    body.className = "pub-card__body";

    const titleEl = document.createElement("h3");
    titleEl.className = "pub-card__title";
    if (pdf) {
      const titleLink = document.createElement("a");
      titleLink.href = pdf;
      titleLink.target = "_blank";
      titleLink.rel = "noopener";
      titleLink.textContent = title;
      titleEl.appendChild(titleLink);
    } else {
      titleEl.textContent = title;
    }
    body.appendChild(titleEl);

    const coauthors = formatCoauthors(authors);
    if (coauthors) {
      const authorsEl = document.createElement("p");
      authorsEl.className = "pub-card__authors";
      authorsEl.textContent = coauthors;
      body.appendChild(authorsEl);
    }

    if (status) {
      const statusEl = document.createElement("p");
      statusEl.className = "pub-card__status";
      statusEl.textContent = status;
      body.appendChild(statusEl);
    }

    const hasCitation = citation && (citation.heading || (citation.refs && citation.refs.length));
    if (pdf || (links && links.length) || hasCitation) {
      const ul = document.createElement("ul");
      ul.className = "pub-card__links";
      const addLink = (label, url) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = label;
        li.appendChild(a);
        ul.appendChild(li);
      };
      if (pdf) addLink("PDF", pdf);
      (links || []).forEach(({ label, url }) => addLink(label, url));
      if (hasCitation) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Citation";
        btn.addEventListener("click", () => openCitationModal(citation));
        li.appendChild(btn);
        ul.appendChild(li);
      }
      body.appendChild(ul);
    }

    const abstractText = abstract || description;
    if (abstractText) {
      const details = document.createElement("details");
      details.className = "pub-card__abstract";
      const summary = document.createElement("summary");
      summary.textContent = "Abstract";
      details.appendChild(summary);
      const text = document.createElement("p");
      text.textContent = abstractText;
      details.appendChild(text);
      body.appendChild(details);
    }

    entry.appendChild(body);
    container.appendChild(entry);
  });
}

function populatePublicationsSection(allItems) {
  const workingPapers = (allItems || []).filter((p) => p.category === "Working Papers");
  const thesis = (allItems || []).filter((p) => p.category === "thesis");
  const workingPapersSection = document.getElementById("research-working-papers-section");
  const thesisSection = document.getElementById("research-thesis-section");
  if (workingPapersSection) workingPapersSection.style.display = workingPapers.length ? "" : "none";
  if (thesisSection) thesisSection.style.display = thesis.length ? "" : "none";
  renderPublicationEntries(document.getElementById("publications-working-papers"), workingPapers);
  renderPublicationEntries(document.getElementById("publications-thesis"), thesis);
}

function populateResearchExperienceSection(items) {
  const container = document.getElementById("research-experience-list");
  const section = document.getElementById("research-experience-section");
  if (!container || !section) return;

  if (!items || !items.length) {
    section.style.display = "none";
    return;
  }

  section.style.display = "";
  items.forEach((item) => {
    const { institution, date, title, description, items: listItems } = item;
    const entry = document.createElement("article");
    entry.className = "experience-entry";

    const dateEl = document.createElement("p");
    dateEl.className = "experience-entry__date";
    dateEl.textContent = date || "";
    entry.appendChild(dateEl);

    const body = document.createElement("div");
    body.className = "experience-entry__body";

    if (title) {
      const titleEl = document.createElement("h3");
      titleEl.className = "experience-entry__title";
      titleEl.textContent = title;
      body.appendChild(titleEl);
    }

    if (institution) {
      const institutionEl = document.createElement("p");
      institutionEl.className = "experience-entry__institution";
      institutionEl.textContent = institution;
      body.appendChild(institutionEl);
    }

    if (description) {
      const descriptionEl = document.createElement("p");
      descriptionEl.className = "experience-entry__description";
      descriptionEl.textContent = description;
      body.appendChild(descriptionEl);
    }

    if (listItems && listItems.length) {
      const list = document.createElement("ol");
      list.className = "experience-entry__items";
      listItems.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
      });
      body.appendChild(list);
    }

    entry.appendChild(body);
    container.appendChild(entry);
  });
}

function populateNewsSection(items) {
  const container = document.getElementById("news-list");
  if (!container) return;
  items.forEach((item) => {
    const { date, details } = item;
    if (!date && !details) return;
    const entry = document.createElement("article");
    entry.className = "news-entry news-entry--simple";
    if (date) {
      const dateEl = document.createElement("p");
      dateEl.className = "news-entry__date";
      dateEl.textContent = date.toUpperCase();
      entry.appendChild(dateEl);
    }
    if (details) {
      const detailsEl = document.createElement("p");
      detailsEl.className = "news-entry__details";
      detailsEl.innerHTML = details;
      entry.appendChild(detailsEl);
    }
    if (entry.childNodes.length) container.appendChild(entry);
  });
}

function populateEventsSection(items) {
  const container = document.getElementById("events-list");
  if (!container) return;
  items.forEach((item) => {
    const { date, title, link, details } = item;
    const entry = document.createElement("article");
    entry.className = "news-entry";
    const dateEl = document.createElement("p");
    dateEl.className = "news-entry__date";
    dateEl.textContent = date.toUpperCase();
    entry.appendChild(dateEl);
    if (title) {
      const titleEl = document.createElement("p");
      titleEl.className = "news-entry__title";
      if (link) {
        const a = document.createElement("a");
        a.href = link;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = title.toUpperCase();
        titleEl.appendChild(a);
      } else {
        titleEl.textContent = title.toUpperCase();
      }
      entry.appendChild(titleEl);
    }
    if (details) {
      const detailsEl = document.createElement("p");
      detailsEl.className = "news-entry__details";
      detailsEl.innerHTML = details;
      entry.appendChild(detailsEl);
    }
    container.appendChild(entry);
  });
}

function populateTeachingSection(items, intro) {
  const container = document.getElementById("teaching-list");
  if (!container) return;
  if (intro) {
    const introEl = document.createElement("p");
    introEl.className = "teaching-intro";
    introEl.textContent = intro;
    container.appendChild(introEl);
  }
  if (!items || !items.length) return;

  // Same layout as Research Experience: terms on the left; course and professor on the right
  const list = document.createElement("div");
  list.className = "research-experience-list";
  items.forEach((item) => {
    const { course, professor, terms } = item;
    const entry = document.createElement("article");
    entry.className = "experience-entry";

    const dateEl = document.createElement("p");
    dateEl.className = "experience-entry__date";
    dateEl.textContent = terms || "";
    entry.appendChild(dateEl);

    const body = document.createElement("div");
    body.className = "experience-entry__body";
    if (course) {
      const courseEl = document.createElement("h3");
      courseEl.className = "experience-entry__title";
      courseEl.textContent = course;
      body.appendChild(courseEl);
    }
    if (professor) {
      const profEl = document.createElement("p");
      profEl.className = "experience-entry__institution";
      profEl.textContent = `Teaching Assistant for ${professor}`;
      body.appendChild(profEl);
    }
    entry.appendChild(body);
    list.appendChild(entry);
  });
  container.appendChild(list);
}

function ensureCopyNotificationEl() {
  let el = document.getElementById("copy-notification");
  if (el) return el;
  el = document.createElement("div");
  el.id = "copy-notification";
  el.className = "copy-notification";
  el.setAttribute("aria-live", "polite");
  document.body.appendChild(el);
  return el;
}

function showCopyNotification(message) {
  const el = ensureCopyNotificationEl();
  el.textContent = message || "Copied to clipboard";
  el.classList.add("copy-notification--visible");
  window.clearTimeout(el._hideTimeout);
  el._hideTimeout = window.setTimeout(() => {
    el.classList.remove("copy-notification--visible");
  }, 2500);
}

function copyTextToClipboard(text) {
  const toCopy = text != null ? String(text) : "";
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(toCopy);
  }
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = toCopy;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.left = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (!ok) reject(new Error("copy-failed"));
      else resolve();
    } catch (e) {
      reject(e);
    }
  });
}

function openCitationModal(citation) {
  const modal = document.getElementById("citation-modal");
  const content = document.getElementById("citation-modal-content");
  if (!modal || !content || !citation) return;
  content.innerHTML = "";
  if (citation.heading) {
    const heading = document.createElement("p");
    heading.className = "citation-modal__heading";
    heading.textContent = citation.heading;
    content.appendChild(heading);
  }
  if (citation.refs && citation.refs.length) {
    const ol = document.createElement("ol");
    ol.className = "citation-modal__list";
    citation.refs.forEach((ref) => {
      if (!ref) return;
      const li = document.createElement("li");
      li.className = "citation-modal__ref";
      li.innerHTML = ref;
      ol.appendChild(li);
    });
    content.appendChild(ol);
  }

  const bibtexWrap = document.createElement("div");
  bibtexWrap.className = "citation-modal__bibtex-wrap";
  const bibtexBtn = document.createElement("button");
  bibtexBtn.type = "button";
  bibtexBtn.className = "citation-modal__bibtex-btn";
  bibtexBtn.textContent = "BibTeX";
  bibtexBtn.addEventListener("click", () => {
    const bibtex =
      citation.bibtex && String(citation.bibtex).trim().length
        ? citation.bibtex
        : "@misc{your_citation_key,\n  title = {TODO},\n  author = {TODO},\n  year = {TODO}\n}";
    copyTextToClipboard(bibtex)
      .then(() => showCopyNotification("BibTeX entry copied to clipboard"))
      .catch(() => showCopyNotification("Could not copy BibTeX"));
  });
  bibtexWrap.appendChild(bibtexBtn);
  content.appendChild(bibtexWrap);

  modal.classList.add("citation-modal--open");
  modal.setAttribute("aria-hidden", "false");
}

function closeCitationModal() {
  const modal = document.getElementById("citation-modal");
  if (!modal) return;
  modal.classList.remove("citation-modal--open");
  modal.setAttribute("aria-hidden", "true");
}

function setupCitationModalHandlers() {
  const modal = document.getElementById("citation-modal");
  const closeBtn = document.querySelector(".citation-modal__close");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCitationModal();
    });
  }
  if (closeBtn) closeBtn.addEventListener("click", closeCitationModal);
}

// Populate all tabs
setupCitationModalHandlers();
populateBio(bio, "home-bio");
populatePublicationsSection(publications);
populateResearchExperienceSection(researchExperience);
populateNewsSection(news);
populateEventsSection(events);
populateTeachingSection(teaching, teachingIntro);

// Tab switching
document.querySelectorAll("[data-tab]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const tab = el.getAttribute("data-tab");
    if (!tab) return;
    document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    const link = document.querySelector(`.nav-link[data-tab="${tab}"]`);
    const panel = document.getElementById(`panel-${tab}`);
    if (link) link.classList.add("active");
    if (panel) panel.classList.add("active");
    // On HOME, the Research and Teaching sections are also shown below the main part
    const main = document.querySelector(".site-main");
    if (main) main.classList.toggle("is-home", tab === "home");
    window.scrollTo(0, 0);
  });
});
