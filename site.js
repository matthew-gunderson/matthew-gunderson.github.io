// Scroll reveal and picture viewer. The site works the same without this file.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal: only things that start below the fold get hidden, then wipe in as they scroll into view.
  var items = [].slice.call(document.querySelectorAll(".reveal"));
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty("--delay", (n++ * 0.12) + "s");
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    var fold = window.innerHeight * 0.92;
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < fold) return;
      el.classList.add("pending");
      io.observe(el);
    });
  }

  // Picture viewer: click a picture to see it large with its caption; Esc, click or Close shuts it.
  var links = [].slice.call(document.querySelectorAll(".gallery figure > a"));
  if (!links.length || typeof HTMLDialogElement !== "function") return;
  var viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "Enlarged picture");
  viewer.innerHTML = '<button class="close" type="button">Close</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(viewer);
  var big = viewer.querySelector("img");
  var caption = viewer.querySelector("figcaption");
  var opener = null;

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var img = link.querySelector("img");
      var text = link.parentNode.querySelector("figcaption");
      big.src = link.href;
      big.alt = img ? img.alt : "";
      caption.textContent = text ? text.textContent : "";
      opener = link;
      root.classList.add("viewing");
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("close", function () {
    root.classList.remove("viewing");
    big.removeAttribute("src");
    if (opener) opener.focus();
  });
})();
