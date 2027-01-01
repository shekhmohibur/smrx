/* SMR Portfolio — static site, vanilla JS.
   Mobile menu, scroll reveal, GitHub repos, live preview modal,
   EmailJS contact form. No frameworks. */
(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuBtn.addEventListener("click", function () {
    setMenu(!mobileMenu.classList.contains("open"));
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- GitHub repos ---------- */
  var repoList = document.getElementById("repoList");
  var repoFallback = document.getElementById("repoFallback");

  function showFallback() {
    repoList.innerHTML = "";
    repoFallback.hidden = false;
  }

  fetch("https://api.github.com/users/shekhmohibur/repos?per_page=100")
    .then(function (res) {
      if (!res.ok) throw new Error("GitHub API " + res.status);
      return res.json();
    })
    .then(function (data) {
      if (!Array.isArray(data) || data.length === 0) {
        showFallback();
        return;
      }
      var repos = data
        .sort(function (a, b) {
          return new Date(b.updated_at) - new Date(a.updated_at);
        })
        .slice(0, 6);

      repoList.innerHTML = "";
      repos.forEach(function (repo) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = repo.html_url;
        a.target = "_blank";
        a.rel = "noreferrer";

        var left = document.createElement("span");
        var name = document.createElement("span");
        name.className = "repo-name";
        name.textContent = repo.name;
        left.appendChild(name);
        if (repo.description) {
          var desc = document.createElement("span");
          desc.className = "repo-desc";
          desc.textContent = repo.description;
          left.appendChild(desc);
        }

        var meta = document.createElement("span");
        meta.className = "repo-meta";
        if (repo.language) {
          var lang = document.createElement("span");
          lang.textContent = repo.language;
          meta.appendChild(lang);
        }
        var stars = document.createElement("span");
        stars.textContent = "★ " + repo.stargazers_count;
        meta.appendChild(stars);
        var forks = document.createElement("span");
        forks.textContent = "⑂ " + repo.forks_count;
        meta.appendChild(forks);

        a.appendChild(left);
        a.appendChild(meta);
        li.appendChild(a);
        repoList.appendChild(li);
      });
    })
    .catch(function () {
      showFallback();
    });

  /* ---------- Live preview modal ---------- */
  var modal = document.getElementById("previewModal");
  var frame = document.getElementById("previewFrame");
  var previewTitle = document.getElementById("previewTitle");
  var lastFocus = null;

  function openPreview(url, title) {
    lastFocus = document.activeElement;
    previewTitle.textContent = title + " — Live Preview";
    frame.src = url;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function closePreview() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    frame.src = "about:blank";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll("[data-preview]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openPreview(btn.getAttribute("data-preview"), btn.getAttribute("data-title"));
    });
  });

  modal.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closePreview);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal.classList.contains("open")) closePreview();
      if (mobileMenu.classList.contains("open")) setMenu(false);
    }
  });

  /* ---------- Contact form (EmailJS) ---------- */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");
  var submitBtn = document.getElementById("formSubmit");

  function setStatus(message, isError) {
    statusEl.textContent = message;
    statusEl.classList.toggle("error", !!isError);
    statusEl.hidden = false;
  }

  if (window.emailjs) {
    window.emailjs.init("w8Il48fkVMoHG4FM3");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("cfName").value.trim();
    var email = document.getElementById("cfEmail").value.trim();
    var message = document.getElementById("cfMessage").value.trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email and message.", true);
      return;
    }
    if (!window.emailjs) {
      setStatus(
        "The mail service could not be reached. Please email mohibur.rahman2003@gmail.com directly.",
        true
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    statusEl.hidden = true;

    window.emailjs
      .send("smrxMail", "template_9psctrt", {
        name: name,
        email: email,
        message: message,
      })
      .then(function () {
        if (window.gtag) {
          window.gtag("event", "contact_message_sent", {
            event_category: "engagement",
            event_label: "contact_form",
          });
        }
        window.location.href = "/thank-you.html";
      })
      .catch(function (err) {
        if (window.console) console.error("EmailJS error:", err);
        setStatus(
          "Something went wrong. Please try again or email mohibur.rahman2003@gmail.com directly.",
          true
        );
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message →";
      });
  });
})();
