"use strict";

const isEnglish = document.documentElement.lang.toLowerCase().startsWith("en");
const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  if (isEnglish) {
    menuToggle.textContent = open ? "Close" : "Menu";
  } else {
    menuToggle.textContent = open ? "닫기" : "메뉴";
  }
  siteNav.toggleAttribute("data-open", open);
}

menuToggle.hidden = false;
document.querySelector(".site-header").classList.add("has-mobile-menu");
menuToggle.addEventListener("click", () => setMenu(!siteNav.hasAttribute("data-open")));
siteNav.addEventListener("click", (event) => {
  if (!event.target.closest("a") || !siteNav.hasAttribute("data-open")) return;
  setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !siteNav.hasAttribute("data-open")) return;
  setMenu(false);
  menuToggle.focus();
});
window.matchMedia("(max-width: 54rem)").addEventListener("change", () => setMenu(false));

document.querySelectorAll("[data-lang-switch]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetLang = link.dataset.langSwitch;
    try {
      localStorage.setItem("kormusicking_lang", targetLang);
    } catch {}
    if (location.protocol === "file:") {
      event.preventDefault();
      location.href = targetLang === "en" ? "en/index.html" : "../index.html";
    }
  });
});

const filters = document.querySelector(".filters");
const filterButtons = [...filters.querySelectorAll("[data-filter]")];
const workCards = document.querySelectorAll("#work-list [data-category]");
filters.hidden = false;
filters.addEventListener("click", (event) => {
  const control = event.target.closest("[data-filter]");
  if (!control) return;
  const selected = control.dataset.filter;
  filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button === control)));
  workCards.forEach((card) => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
});

const copyEmail = document.querySelector("#copy-email");
const emailAddress = document.querySelector("#email-address");
const copyStatus = document.querySelector("#copy-status");

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  return ok;
}

if (copyEmail && emailAddress && copyStatus) {
  const successMsg = isEnglish
    ? "Email address copied to clipboard."
    : "이메일 주소를 복사했습니다.";
  const failMsg = isEnglish
    ? "Automatic copy unavailable. Please select and copy the email address above."
    : "자동 복사를 사용할 수 없습니다. 아래 이메일 주소를 선택해 복사해 주세요.";

  copyEmail.addEventListener("click", async () => {
    const address = emailAddress.textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      copyStatus.textContent = successMsg;
    } catch {
      if (fallbackCopy(address)) {
        copyStatus.textContent = successMsg;
      } else {
        copyStatus.textContent = failMsg;
      }
    }
  });
}
