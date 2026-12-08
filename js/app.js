(() => {
  const basicTrigger = document.getElementById("basic-trigger");
  const basicDropdown = document.getElementById("basic-dropdown");
  const basicStatus = document.getElementById("basic-status");
  const premiumTrigger = document.getElementById("premium-trigger");
  const premiumDropdown = document.getElementById("premium-dropdown");
  const premiumStatus = document.getElementById("premium-status");

  function setExpanded(trigger, panel, expanded) {
    trigger.setAttribute("aria-expanded", String(expanded));
    panel.hidden = !expanded;
  }

  basicTrigger.addEventListener("click", () => {
    const expanded = basicTrigger.getAttribute("aria-expanded") === "true";
    setExpanded(basicTrigger, basicDropdown, !expanded);
  });

  premiumTrigger.addEventListener("click", () => {
    const expanded = premiumTrigger.getAttribute("aria-expanded") === "true";
    setExpanded(premiumTrigger, premiumDropdown, !expanded);
  });

  document.querySelectorAll(".basic-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".basic-item").forEach(button => button.classList.remove("active"));
      item.classList.add("active");
      basicStatus.textContent = `${item.dataset.label} selected`;
      if (item.classList.contains("signout")) {
        basicStatus.textContent = "Sign Out selected · Demo only";
      }
    });
  });

  document.querySelectorAll(".premium-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".premium-item").forEach(button => button.classList.remove("active"));
      item.classList.add("active");
      premiumStatus.textContent = `${item.dataset.label} selected · ${item.dataset.description}`;
      if (item.classList.contains("signout")) {
        premiumStatus.textContent = "Sign Out selected · Demo only";
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setExpanded(basicTrigger, basicDropdown, false);
      setExpanded(premiumTrigger, premiumDropdown, false);
      basicTrigger.focus();
    }
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".basic-menu")) {
      setExpanded(basicTrigger, basicDropdown, false);
    }
    if (!event.target.closest(".premium-menu")) {
      setExpanded(premiumTrigger, premiumDropdown, false);
    }
  });
})();
