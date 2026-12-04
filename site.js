// Micro-interactions only. Every page reads fine with this file blocked.
(() => {
  // Theme toggle. Paper is the default whatever the system says; the black
  // sheet is opt-in. The inline script in <head> applies a stored choice (or
  // ?theme=dark) before paint. Without light-dark() the CSS can only show
  // paper, so the button stays hidden. aria-pressed="true" means black sheet.
  const root = document.documentElement;
  const toggle = document.querySelector("[data-theme-toggle]");
  if (toggle && CSS.supports("color", "light-dark(#000, #fff)")) {
    const dark = () => root.dataset.theme === "dark";
    const sync = () => toggle.setAttribute("aria-pressed", String(dark()));
    toggle.hidden = false;
    sync();
    toggle.addEventListener("click", () => {
      const next = dark() ? "light" : "dark";
      if (next === "dark") root.dataset.theme = "dark"; else delete root.dataset.theme;
      try { localStorage.setItem("theme", next); } catch { /* private mode: choice lasts for this page only */ }
      sync();
    });
  }

  // Copy a citation block. The button ships hidden and only appears when JS can run it.
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const src = document.getElementById(btn.dataset.copy);
    if (!src || !navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(src.innerText.trim());
        btn.textContent = "copied";
        btn.dataset.state = "done";
      } catch {
        btn.textContent = "copy blocked: select the text";
      }
      setTimeout(() => { btn.textContent = "copy"; delete btn.dataset.state; }, 2400);
    });
  });

  // Day counter to a deadline. The HTML already says "deadline YYYY-MM-DD".
  const day = 864e5;
  document.querySelectorAll("[data-deadline]").forEach((el) => {
    const end = Date.parse(el.dataset.deadline);
    if (Number.isNaN(end)) return;
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const left = Math.round((end - today) / day);
    el.textContent = left > 0 ? `D−${left}` : left === 0 ? "due today" : "past due, verdict pending";
  });

  // Filter counts: the HTML ships numbers for a blocked script, then each
  // count is recounted from the list, so a new entry cannot leave one stale.
  const list = document.querySelector(".filterable");
  if (list) list.querySelectorAll(".filter input").forEach((input) => {
    const key = input.id.slice(2);
    const sel = key === "all" ? ".entry" : key === "pub" ? '.entry[data-state="published"]' : `.entry[data-type="${key}"]`;
    const count = list.querySelector(`label[for="${input.id}"] .count`);
    if (count) count.textContent = list.querySelectorAll(sel).length;
  });

  // 404: echo the requested path as text, never as HTML.
  const path = document.querySelector("[data-path]");
  if (path) path.textContent = location.pathname;
  // The report link ends on "Broken URL: "; the issue body gets the address itself.
  const report = document.querySelector("[data-report]");
  if (report) report.href += encodeURIComponent(location.href);

  // Subscribe: the error element sits in aria-describedby from the start and
  // stays empty while the field is fine, so nothing is announced. It gets its
  // text (and becomes visible) once the user commits a bad value or submits.
  // Without JS, CSS shows the static text on :user-invalid and the browser's
  // own validation message covers screen readers.
  document.querySelectorAll("form[data-subscribe]").forEach((form) => {
    const input = form.querySelector("input[type=email]");
    const err = form.querySelector(".error");
    if (input && err) {
      const msg = err.textContent;
      let touched = false;
      err.textContent = "";
      err.dataset.live = "";
      input.setAttribute("aria-describedby", `${err.id} ${input.getAttribute("aria-describedby") || ""}`.trim());
      const sync = () => {
        const bad = touched && !input.validity.valid;
        input.setAttribute("aria-invalid", String(bad));
        err.textContent = bad ? msg : "";
      };
      const touch = () => { touched = true; sync(); };
      input.addEventListener("change", touch);
      input.addEventListener("invalid", touch);
      input.addEventListener("input", sync);
    }
    // No backend: the form GETs GitHub's new-issue page in a new tab. Without
    // JS the email field itself is named "body"; with JS it is renamed away so
    // the issue body can carry a sentence around the address.
    form.addEventListener("submit", () => {
      if (!input) return;
      let body = form.querySelector("input[type=hidden][name=body]");
      if (!body) {
        body = Object.assign(document.createElement("input"), { type: "hidden", name: "body" });
        form.append(body);
      }
      body.value = `Please add this address to the H0rowitz list.\n\nAddress: ${input.value}\nPage: ${location.pathname}`;
      input.removeAttribute("name");
    });
  });
})();
