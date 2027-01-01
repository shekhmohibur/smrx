/* SMR Portfolio — static site, vanilla JS.
   Mobile menu, scroll reveal, count-up stats, live QR demo,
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      setMenu(false);
    }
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

  /* ---------- Count-up stats ---------- */
  var counters = document.querySelectorAll(".count");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = String(target);
      return;
    }
    var start = null;
    var duration = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) {
      cObserver.observe(el);
    });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Live QR demo (one of the 13 free tools) ---------- */
  var qrInput = document.getElementById("qrInput");
  var qrGenerate = document.getElementById("qrGenerate");
  var qrDownload = document.getElementById("qrDownload");
  var qrBox = document.getElementById("qrBox");
  var qrStatus = document.getElementById("qrStatus");
  var qrLibReady = typeof window.QRCode !== "undefined";
  var qrTimer = null;

  function setStatus(message, isLink) {
    qrStatus.innerHTML = "";
    if (!message) return;
    if (isLink) {
      var a = document.createElement("a");
      a.href = "https://tools.piccoit.com/tools/qr-code-generator.html";
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = message;
      qrStatus.appendChild(a);
    } else {
      qrStatus.textContent = message;
    }
  }

  function makeQR() {
    var text = qrInput.value.trim();
    if (!text) {
      qrBox.innerHTML = '<p class="qr-empty">Type something first — a link, a name, anything.</p>';
      qrDownload.disabled = true;
      setStatus("");
      return;
    }
    if (!qrLibReady) {
      setStatus("Could not load the QR tool here — use the full tool instead: ", false);
      var a = document.createElement("a");
      a.href = "https://tools.piccoit.com/tools/qr-code-generator.html";
      a.target = "_blank";
      a.rel = "noreferrer";
      a.textContent = "Open the QR Code Generator ↗";
      qrStatus.appendChild(a);
      return;
    }
    qrBox.innerHTML = "";
    try {
      // eslint-disable-next-line no-new
      new window.QRCode(qrBox, {
        text: text,
        width: 200,
        height: 200,
        colorDark: "#1c1a17",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } catch (err) {
      qrBox.innerHTML = '<p class="qr-empty">That text is too long for a QR code — try something shorter.</p>';
      qrDownload.disabled = true;
      return;
    }
    var done = document.createElement("p");
    done.className = "qr-done";
    done.textContent = "✓ Done — scan it with your phone camera.";
    qrBox.appendChild(done);
    qrDownload.disabled = false;
    setStatus("Made with the same tool as on tools.piccoit.com — free, no sign-up.");
    if (window.gtag) {
      window.gtag("event", "qr_generated", { event_category: "engagement" });
    }
  }

  function downloadQR() {
    var canvas = qrBox.querySelector("canvas");
    var img = qrBox.querySelector("img");
    var dataUrl = null;
    if (canvas) {
      try {
        dataUrl = canvas.toDataURL("image/png");
      } catch (err) {
        dataUrl = null;
      }
    }
    if (!dataUrl && img) dataUrl = img.src;
    if (!dataUrl) return;
    var a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qr-code.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  qrGenerate.addEventListener("click", makeQR);
  qrDownload.addEventListener("click", downloadQR);
  qrInput.addEventListener("input", function () {
    window.clearTimeout(qrTimer);
    qrTimer = window.setTimeout(makeQR, 450);
  });
  // Generate the default QR once the page (and the QR library) is ready.
  function initQR() {
    qrLibReady = typeof window.QRCode !== "undefined";
    makeQR();
  }
  if (document.readyState === "complete") {
    initQR();
  } else {
    window.addEventListener("load", initQR);
    window.setTimeout(initQR, 2500);
  }

  /* ---------- Contact form (EmailJS) ---------- */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");
  var submitBtn = document.getElementById("formSubmit");

  function setFormStatus(message, isError) {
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
      setFormStatus("Please fill in your name, email and message.", true);
      return;
    }
    if (!window.emailjs) {
      setFormStatus(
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
        message: message
      })
      .then(function () {
        if (window.gtag) {
          window.gtag("event", "contact_message_sent", {
            event_category: "engagement",
            event_label: "contact_form"
          });
        }
        window.location.href = "/thank-you.html";
      })
      .catch(function (err) {
        if (window.console) console.error("EmailJS error:", err);
        setFormStatus(
          "Something went wrong. Please try again or email mohibur.rahman2003@gmail.com directly.",
          true
        );
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message →";
      });
  });
})();
