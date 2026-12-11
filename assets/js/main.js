// Mobile menu, contact form and give form.
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Contact form. With a form service address in site.json (formEndpoint) it posts there.
  // Without one it opens the visitor's email app with the message filled in.
  document.querySelectorAll(".contact-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var endpoint = form.dataset.endpoint;
      var data = new FormData(form);
      if (endpoint) {
        status.textContent = "Sending...";
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            form.reset();
            status.textContent = "Thanks for submitting!";
          })
          .catch(function () { status.textContent = "Sorry, that didn't send. Please try again."; });
        return;
      }
      var to = form.dataset.email;
      if (!to) {
        status.textContent = "Our contact form is coming soon. Please reach us on Facebook for now.";
        return;
      }
      var name = (data.get("first_name") + " " + data.get("last_name")).trim();
      var body = data.get("message") + "\n\n" + name + "\n" + data.get("email");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Message from " + name) + "&body=" + encodeURIComponent(body);
      status.textContent = "Thanks for submitting!";
    });
  });

  // Give form. Updates the button text and sends people to the giving page in site.json (giveUrl).
  document.querySelectorAll(".give-form").forEach(function (form) {
    var button = form.querySelector("button");
    var status = form.querySelector(".form-status");
    function update() {
      var amount = form.querySelector("input[name=amount]:checked").value;
      button.textContent = amount === "other" ? "Donate" : "Donate $" + amount;
    }
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var url = form.dataset.giveUrl;
      if (url) { window.open(url, "_blank", "noopener"); return; }
      status.textContent = "Online giving is coming soon. Thank you for your heart to give.";
    });
    update();
  });
  // Search box in the contact bar: the icon opens the box, and a second click searches.
  document.querySelectorAll(".topbar-search").forEach(function (form) {
    var input = form.querySelector("input");
    var toggle = form.querySelector(".search-toggle");
    toggle.addEventListener("click", function () {
      if (form.classList.contains("open") && input.value.trim()) { form.submit(); return; }
      var open = form.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) input.focus();
    });
  });

  // Search results page.
  var results = document.querySelector(".search-results");
  if (results) {
    var q = (new URLSearchParams(location.search).get("q") || "").trim();
    var status = document.querySelector(".search-status");
    document.getElementById("q").value = q;
    if (q) {
      fetch(results.dataset.index).then(function (r) { return r.json(); }).then(function (pages) {
        var words = q.toLowerCase().split(/\s+/);
        var hits = pages.filter(function (p) {
          var hay = (p.title + " " + p.text).toLowerCase();
          return words.every(function (w) { return hay.indexOf(w) !== -1; });
        });
        status.textContent = hits.length ? hits.length + (hits.length === 1 ? " page" : " pages") + " found for \u201c" + q + "\u201d" : "No pages found for \u201c" + q + "\u201d";
        hits.forEach(function (p) {
          var i = p.text.toLowerCase().indexOf(words[0]);
          var start = Math.max(0, i - 80);
          var snippet = (start ? "\u2026" : "") + p.text.slice(start, start + 220) + "\u2026";
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = p.url; a.textContent = p.title;
          var para = document.createElement("p");
          para.textContent = snippet;
          li.appendChild(a); li.appendChild(para); results.appendChild(li);
        });
      });
    }
  }

  // Media page filters.
  var tabs = document.querySelectorAll(".media-tabs button");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.toggle("active", t === tab); });
      document.querySelectorAll(".media-grid figure").forEach(function (f) {
        f.hidden = tab.dataset.cat !== "all" && f.dataset.cat !== tab.dataset.cat;
      });
    });
  });
})();
