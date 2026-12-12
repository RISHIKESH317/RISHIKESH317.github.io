(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var ongoingContainer = document.getElementById("ongoing-project");
  var projectsGrid = document.getElementById("projects-grid");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var contactLinksContainer = document.getElementById("contact-links");

  function setMenuOpen(open) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createDetailItem(label, value) {
    var wrapper = createEl("div", "project-detail-item");
    wrapper.appendChild(createEl("dt", "", label));
    wrapper.appendChild(createEl("dd", "", value));
    return wrapper;
  }

  function renderOngoingProject() {
    var op = window.ONGOING_PROJECT;
    if (!ongoingContainer || !op) return;

    ongoingContainer.innerHTML = "";

    var overview = createEl("div", "ongoing-overview");
    var badges = createEl("div", "ongoing-badges");
    badges.appendChild(createEl("span", "status-pill", "Status: " + op.status));
    badges.appendChild(createEl("span", "collab-note", op.collaboration));
    overview.appendChild(badges);
    overview.appendChild(createEl("h4", "ongoing-title", op.title));
    overview.appendChild(createEl("p", "ongoing-summary", op.summary));

    var contribWrap = createEl("div", "ongoing-contributions");
    contribWrap.appendChild(createEl("h5", "", "Key Contributions"));
    var ul = createEl("ul");
    (op.contributions || []).forEach(function (point) {
      ul.appendChild(createEl("li", "", point));
    });
    contribWrap.appendChild(ul);

    ongoingContainer.appendChild(overview);
    ongoingContainer.appendChild(contribWrap);
  }

  function renderProjects(filter) {
    if (!projectsGrid || !Array.isArray(window.PROJECTS)) return;

    var items = window.PROJECTS.filter(function (project) {
      return filter === "all" || project.category === filter;
    });

    projectsGrid.innerHTML = "";

    items.forEach(function (project) {
      var card = createEl("article", "project-card");

      var header = createEl("header", "project-header");
      var metaRow = createEl("div", "project-meta-row");
      metaRow.appendChild(createEl("span", "project-target", project.target));
      metaRow.appendChild(createEl("span", "project-badge", project.categoryLabel));
      header.appendChild(metaRow);
      header.appendChild(createEl("h4", "project-title", project.title));
      card.appendChild(header);

      var details = createEl("dl", "project-details");
      details.appendChild(createDetailItem("Problem", project.problem));
      details.appendChild(createDetailItem("Built", project.built));
      details.appendChild(createDetailItem("Hardware", project.hardware));
      details.appendChild(createDetailItem("Software & Protocols", project.software));
      details.appendChild(createDetailItem("Contribution", project.contribution));
      card.appendChild(details);

      var footer = createEl("div", "project-footer");
      var githubLink = createEl("a", "project-link", "GitHub Repository");
      githubLink.href = project.githubUrl;
      githubLink.target = "_blank";
      githubLink.rel = "noopener noreferrer";
      footer.appendChild(githubLink);

      if (project.liveUrl) {
        var liveLink = createEl("a", "project-link project-link-secondary", "Live Web IDE");
        liveLink.href = project.liveUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        footer.appendChild(liveLink);
      }

      card.appendChild(footer);
      projectsGrid.appendChild(card);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      renderProjects(selected);
    });
  });

  function createContactItem(label, value, href, isExternal) {
    var link = createEl("a", "contact-item");
    link.href = href;
    if (isExternal) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.appendChild(createEl("span", "contact-label", label));
    link.appendChild(createEl("span", "contact-value", value));
    return link;
  }

  function syncSiteConfig() {
    var cfg = window.SITE_CONFIG;
    if (!cfg) return;

    var resumeBtn = document.getElementById("hero-resume-btn");
    if (resumeBtn && cfg.resumePdfPath) {
      resumeBtn.href = cfg.resumePdfPath;
    }

    var heroGithub = document.getElementById("hero-github-btn");
    if (heroGithub && cfg.githubUrl) {
      heroGithub.href = cfg.githubUrl;
    }

    if (!contactLinksContainer) return;
    contactLinksContainer.innerHTML = "";

    if (cfg.phone && cfg.phoneHref) {
      contactLinksContainer.appendChild(
        createContactItem("Phone", cfg.phone, cfg.phoneHref, false)
      );
    }

    if (cfg.email) {
      contactLinksContainer.appendChild(
        createContactItem("Email", cfg.email, "mailto:" + cfg.email, false)
      );
    }

    if (cfg.linkedinUrl && cfg.linkedinUrl.trim() !== "") {
      contactLinksContainer.appendChild(
        createContactItem(
          "LinkedIn",
          cfg.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
          cfg.linkedinUrl.trim(),
          true
        )
      );
    }

    if (cfg.githubUrl) {
      contactLinksContainer.appendChild(
        createContactItem(
          "GitHub",
          cfg.githubUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
          cfg.githubUrl,
          true
        )
      );
    }
  }

  syncSiteConfig();
  renderOngoingProject();
  renderProjects("all");
})();
