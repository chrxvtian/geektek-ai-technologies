/* GeekTek prism build — capture parsing + form-side guardrails.
   Guardrails implemented here (ai-guardrails.md, Part 2, form side):
   2.2 honeypot + minimum time-to-submit (a form completed faster than
       a human can type is refused, politely, with the phone number).
   2.1 client-side submission throttle (per-browser assist; the edge
       limits themselves live with the form host — see GUARDRAILS.md).
   The AI chat ships DISABLED in this build: the Part 1 go-live gates
   (scope fence service, output check, kill switch, audit log, budget
   counters) have no backend to live in yet, so no chat code exists
   on these pages at all. See GUARDRAILS.md. */
(function () {
  "use strict";
  var PHONE_TEXT = "(951) 384-9055";
  var pageLoadedAt = Date.now();
  var MIN_FILL_MS = 2000;          /* guardrail 2.2 */
  var THROTTLE_MAX = 5;            /* guardrail 2.1: per hour, per browser */
  var THROTTLE_WINDOW = 60 * 60 * 1000;

  function throttleOk() {
    try {
      var raw = localStorage.getItem("gt_submits");
      var list = raw ? JSON.parse(raw) : [];
      var now = Date.now();
      list = list.filter(function (t) { return now - t < THROTTLE_WINDOW; });
      if (list.length >= THROTTLE_MAX) return false;
      list.push(now);
      localStorage.setItem("gt_submits", JSON.stringify(list));
      return true;
    } catch (e) { return true; }   /* storage unavailable: do not block a human */
  }

  function guardForm(form, noteEl) {
    form.addEventListener("submit", function (ev) {
      var honey = form.querySelector('[name="_honey"]');
      if (honey && honey.value) {           /* bot filled the invisible field */
        ev.preventDefault();
        if (noteEl) noteEl.innerHTML = '<span class="bad">That submission could not be sent.</span> Please call ' + PHONE_TEXT + ".";
        return;
      }
      if (Date.now() - pageLoadedAt < MIN_FILL_MS) {
        ev.preventDefault();
        if (noteEl) noteEl.innerHTML = '<span class="bad">That was too fast to send.</span> Take a breath and send again — or call ' + PHONE_TEXT + ".";
        return;
      }
      if (!throttleOk()) {
        ev.preventDefault();
        if (noteEl) noteEl.innerHTML = '<span class="bad">Several requests have already gone in from here.</span> For anything urgent, call ' + PHONE_TEXT + ".";
        return;
      }
    });
  }

  /* ---------- one-sentence capture (functionality spec 1.1) ---------- */
  var SERVICES = [
    { name: "Solar", keys: ["solar", "panel", "panels", "power bill", "electric bill", "battery backup"] },
    { name: "Computer & Laptop Repair", keys: ["laptop", "computer", "pc", "macbook", "screen", "crash", "slow", "virus", "won't start", "wont start", "not starting", "broken"] },
    { name: "Home & Office Networking", keys: ["wi-fi", "wifi", "wi fi", "internet", "network", "router", "printer", "mesh", "ethernet", "dropping", "buffering"] },
    { name: "Smart Home & AV", keys: ["tv", "television", "doorbell", "camera", "cameras", "thermostat", "speaker", "smart home", "streaming", "home theater"] },
    { name: "Phones & Devices", keys: ["phone", "iphone", "android", "tablet", "ipad", "transfer", "new phone"] },
    { name: "Cybersecurity", keys: ["hacked", "hack", "password", "passwords", "security", "scam", "phishing", "malware", "2fa", "account locked"] },
    { name: "Small Business IT", keys: ["crm", "shopify", "office 365", "microsoft 365", "google workspace", "business email", "point of sale", "pos "] },
    { name: "IT Services", keys: ["office", "business", "team", "employees", "work computers"] },
    { name: "Tech Tutoring & Seniors Help", keys: ["learn", "teach", "tutoring", "senior", "mom", "dad", "grandma", "grandpa", "how to"] }
  ];
  var SERVICE_OPTIONS = SERVICES.map(function (s) { return s.name; }).concat(["Something else"]);
  var URGENCY_OPTIONS = ["Right away", "This week", "Flexible"];
  var WHERE_OPTIONS = ["On-site, Riverside County", "Remote", "Not sure yet"];

  function parseSentence(text) {
    var t = " " + text.toLowerCase() + " ";
    var service = null;
    for (var i = 0; i < SERVICES.length; i++) {
      for (var j = 0; j < SERVICES[i].keys.length; j++) {
        if (t.indexOf(SERVICES[i].keys[j]) !== -1) { service = SERVICES[i].name; break; }
      }
      if (service) break;
    }
    var urgency = "Flexible";
    if (/(today|asap|urgent|right away|emergency|now)\b/.test(t)) urgency = "Right away";
    else if (/(tomorrow|this week|week|soon)\b/.test(t)) urgency = "This week";
    var where = "Not sure yet";
    if (t.indexOf("remote") !== -1 || t.indexOf("screen share") !== -1) where = "Remote";
    else if (/(office|home|house|shop|store|onsite|on-site|on site)\b/.test(t)) where = "On-site, Riverside County";
    return { service: service, urgency: urgency, where: where };
  }

  function makeChip(label, options, startValue, input) {
    var chip = document.createElement("span");
    chip.className = "chip";
    var text = document.createElement("span");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Change";
    var idx = options.indexOf(startValue);
    if (idx < 0) idx = 0;
    function render() {
      text.textContent = label + " · " + options[idx];
      input.value = options[idx];
    }
    btn.addEventListener("click", function () {
      idx = (idx + 1) % options.length;
      render();
    });
    render();
    chip.appendChild(text);
    chip.appendChild(btn);
    return chip;
  }

  document.querySelectorAll("[data-capture]").forEach(function (cap) {
    var form = cap.querySelector("form");
    var input = cap.querySelector("[data-sentence]");
    var btn = cap.querySelector("[data-sort]");
    var status = cap.querySelector(".status");
    var chipsBox = cap.querySelector(".chips");
    var raw = cap.querySelector(".raw b");
    var svcInput = cap.querySelector('[name="service"]');
    var urgInput = cap.querySelector('[name="urgency"]');
    var whereInput = cap.querySelector('[name="where"]');
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!form || !input || !btn) return;
    guardForm(form, status);
    btn.addEventListener("click", function () {
      var sentence = input.value.trim();
      if (!sentence) {
        status.innerHTML = '<span class="bad">One sentence is all it takes.</span> Describe the problem and sort it again.';
        input.focus();
        return;
      }
      if (cap.classList.contains("done")) return;
      cap.classList.add("sorting");
      status.textContent = "Sorting your sentence…";
      setTimeout(function () {
        cap.classList.remove("sorting");
        var parsed = parseSentence(sentence);
        if (!parsed.service) {
          /* parse failure: hand the visitor to the plain form with
             their sentence carried into the message field (spec 1.1) */
          status.innerHTML = '<span class="bad">That one needs the plain form.</span> Your sentence is already in it, below — nothing was lost.';
          var plain = document.querySelector("[data-plainform]");
          if (plain) {
            var msg = plain.querySelector('[name="message"]');
            if (msg && !msg.value) msg.value = sentence;
            plain.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
            var first = plain.querySelector('[name="name"]');
            if (first) first.focus({ preventScroll: true });
          }
          return;
        }
        cap.classList.add("done");
        if (raw) { raw.textContent = "“" + sentence + "”"; var rp = cap.querySelector(".raw"); if (rp) rp.hidden = false; }
        chipsBox.innerHTML = "";
        chipsBox.appendChild(makeChip("Service", SERVICE_OPTIONS, parsed.service, svcInput));
        chipsBox.appendChild(makeChip("Urgency", URGENCY_OPTIONS, parsed.urgency, urgInput));
        chipsBox.appendChild(makeChip("Where", WHERE_OPTIONS, parsed.where, whereInput));
        status.innerHTML = '<span class="ok">Sorted.</span> Check the chips — change any that are wrong — then add your details. Nothing sends until you send it.';
      }, reduced ? 60 : 1200);
    });
  });

  /* plain fallback forms (spec 1.1: always reachable, same pipeline) */
  document.querySelectorAll("[data-plainform]").forEach(function (form) {
    guardForm(form, form.querySelector(".formnote"));
  });
})();
