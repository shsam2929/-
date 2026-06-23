(() => {
  const revealSelectors = [
    "section",
    ".hero-card",
    ".properties-hero-card",
    ".promo-card",
    ".property-card",
    ".property-item",
    ".city-card",
    ".company-card",
    ".registry-card",
    ".contact-card",
    ".feature-card",
    ".info-card",
    ".search-box",
    ".db-card",
    ".stat-card",
    ".table-wrap",
    ".message-card",
    ".topbar",
    ".sidebar .brand-box",
    ".side-links li"
  ];

  const markAnimatedElements = () => {
    const nodes = document.querySelectorAll(revealSelectors.join(","));

    nodes.forEach((node, index) => {
      if (node.hasAttribute("data-animate")) return;

      let animation = "up";
      if (node.matches(".side-links li:nth-child(odd), .city-card, .company-card")) animation = "left";
      if (node.matches(".side-links li:nth-child(even), .property-card, .property-item, .db-card")) animation = "right";
      if (node.matches(".hero-card, .properties-hero-card, .promo-card, .search-box, .stat-card")) animation = "zoom";

      node.setAttribute("data-animate", animation);
      node.style.setProperty("--motion-delay", `${Math.min(index * 45, 360)}ms`);
    });
  };

  const activateAnimations = () => {
    document.body.classList.add("page-ready");
    markAnimatedElements();

    const animatedNodes = document.querySelectorAll("[data-animate]");
    if (!("IntersectionObserver" in window)) {
      animatedNodes.forEach((node) => node.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    animatedNodes.forEach((node) => observer.observe(node));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", activateAnimations, { once: true });
  } else {
    activateAnimations();
  }
})();
