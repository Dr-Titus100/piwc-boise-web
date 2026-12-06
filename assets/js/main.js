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
})();
