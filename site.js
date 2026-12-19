(function () {
  var nodes = document.querySelectorAll("section, .card, .stack span");
  nodes.forEach(function (el) {
    el.classList.add("reveal");
  });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    nodes.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  var form = document.querySelector("[data-access-form]");
  if (form) {
    var thanks = form.querySelector("[data-thanks]");
    var sink = form.querySelector("[data-sink]");
    var sent = false;
    form.addEventListener("submit", function (event) {
      var honey = form.querySelector("[data-honey]");
      if (honey && honey.value) {
        event.preventDefault();
        return;
      }
      sent = true;
    });
    if (sink) {
      sink.addEventListener("load", function () {
        if (!sent || !thanks) return;
        thanks.hidden = false;
        form.reset();
        sent = false;
      });
    }
  }
})();
