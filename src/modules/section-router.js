const SECTION_FADE_MS = 375;
const HEIGHT_STEP_MS = 75;
const HEIGHT_SETTLE_MS = 750 + 375;

function initLoadAnimation() {
  const start = () => {
    setTimeout(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-playing");

      setTimeout(() => {
        document.body.classList.remove("is-playing");
        document.body.classList.add("is-ready");
      }, 1000);
    }, 100);
  };

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start, { once: true });
  }
}

export default function initSectionRouter() {
  initLoadAnimation();

  const sections = Array.from(
    document.querySelectorAll(".site-main > .inner section[data-section]"),
  );

  if (sections.length === 0) {
    return;
  }

  const sectionMap = new Map(
    sections.map((section) => [section.dataset.section, section]),
  );
  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".site-footer");
  let current = null;
  let locked = false;
  let pendingTarget = null;

  const schedule = (callback, delay) => window.setTimeout(callback, delay);

  const getHashName = () => {
    const raw = window.location.hash
      .replace(/^#/, "")
      .split("?")[0]
      .toLowerCase();

    if (!raw || raw === "home") {
      return "home";
    }

    return sectionMap.has(raw) ? raw : null;
  };

  const setInitialSection = () => {
    const name = getHashName();

    if (name === null) {
      window.history.replaceState(null, "", "#home");
    }

    const initial = sectionMap.get(name ?? "home");

    sections.forEach((section) => {
      if (section === initial) {
        section.classList.add("active");
        section.style.display = "";
      } else {
        section.classList.add("inactive");
        section.style.display = "none";
      }
    });

    current = initial;
    locked = false;
    pendingTarget = null;
    window.scrollTo(0, 0);
  };

  const activateSection = (target) => {
    if (locked) {
      pendingTarget = target;
      return false;
    }

    if (!target.classList.contains("inactive")) {
      window.scrollTo(0, 0);
      return false;
    }

    locked = true;

    const previous = current;
    const hideHeader = target.dataset.hideHeader === "true";
    const hideFooter = target.dataset.hideFooter === "true";
    let previousHeight = 0;

    current = target;

    if (header && hideHeader) {
      header.classList.add("hidden");
      schedule(() => {
        header.style.display = "none";
      }, SECTION_FADE_MS);
    }

    if (footer && hideFooter) {
      footer.classList.add("hidden");
      schedule(() => {
        footer.style.display = "none";
      }, SECTION_FADE_MS);
    }

    if (previous) {
      previousHeight = previous.offsetHeight;
      previous.classList.add("inactive");

      schedule(() => {
        previous.style.display = "none";
        previous.classList.remove("active");
      }, SECTION_FADE_MS);
    }

    schedule(() => {
      if (header && !hideHeader) {
        header.style.display = "";
        schedule(() => {
          header.classList.remove("hidden");
        }, 0);
      }

      if (footer && !hideFooter) {
        footer.style.display = "";
        schedule(() => {
          footer.classList.remove("hidden");
        }, 0);
      }

      target.style.display = "";
      window.scrollTo(0, 0);

      const targetHeight = target.offsetHeight;

      if (targetHeight > previousHeight) {
        target.style.maxHeight = `${previousHeight}px`;
        target.style.minHeight = "0";
      } else {
        target.style.maxHeight = "";
        target.style.minHeight = `${previousHeight}px`;
      }

      schedule(() => {
        target.classList.remove("inactive");
        target.classList.add("active");
        target.style.minHeight = `${targetHeight}px`;
        target.style.maxHeight = `${targetHeight}px`;

        schedule(() => {
          target.style.transition = "none";
          target.style.minHeight = "";
          target.style.maxHeight = "";

          schedule(() => {
            target.style.transition = "";
            locked = false;

            const next = pendingTarget;
            pendingTarget = null;

            if (next && next !== current) {
              activateSection(next);
            }
          }, HEIGHT_STEP_MS);
        }, HEIGHT_SETTLE_MS);
      }, HEIGHT_STEP_MS);
    }, SECTION_FADE_MS);

    return false;
  };

  setInitialSection();

  window.addEventListener("hashchange", () => {
    const name = getHashName();
    let target;

    if (name === null) {
      window.history.replaceState(null, "", "#home");
      target = sectionMap.get("home");
    } else {
      target = sectionMap.get(name);
    }

    activateSection(target);
  });
}
