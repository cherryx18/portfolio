/* little demos for Lakshmi Charan's portfolio */

/* ---- LLM Playground: fake token stream ---- */
(function () {
  const out = document.getElementById("llmOut");
  const btn = document.getElementById("llmRun");
  const tok = document.getElementById("llmTok");
  const tps = document.getElementById("llmTps");
  if (!out || !btn) return;

  const reply =
    "Sure! An LLM is just a next-word predictor. It reads your tokens, weighs them through layers of attention, then samples the next token. Repeat, and you get a reply.";

  let running = false;

  btn.addEventListener("click", () => {
    if (running) return;
    running = true;
    out.textContent = "";
    tok.textContent = "0";
    tps.textContent = "0";

    const pieces = reply.split(" ");
    const start = performance.now();
    let i = 0;

    const timer = setInterval(() => {
      if (i >= pieces.length) {
        clearInterval(timer);
        running = false;
        const secs = Math.max((performance.now() - start) / 1000, 0.3);
        tps.textContent = Math.round(pieces.length / secs);
        return;
      }
      out.textContent += (i ? " " : "") + pieces[i];
      i += 1;
      tok.textContent = String(i);
    }, 90);
  });
})();

/* ---- Digital Detective: tiny terminal ---- */
(function () {
  const form = document.getElementById("detForm");
  const input = document.getElementById("detIn");
  const out = document.getElementById("detOut");
  if (!form || !input || !out) return;

  const missions = [
    "00 · setup — GitHub workspace",
    "01 · computer basics — the IPOS cycle",
    "02 · terminal — files and folders",
    "03 · operating systems",
    "04 · how programs run",
    "05 · numbers and data",
    "06 · git and github",
    "07 · computer networks",
    "08 · final report"
  ];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmd = input.value.trim();
    if (!cmd) return;
    input.value = "";
    let reply = "";

    if (cmd === "help") {
      reply = "commands: whoami · ls missions · open <n> · clear";
    } else if (cmd === "whoami") {
      reply = "detective — Lakshmi Charan · first-year B.Tech CS";
    } else if (cmd === "ls missions") {
      reply = missions.join("\n");
    } else if (cmd.startsWith("open ")) {
      const n = cmd.slice(5).trim().padStart(2, "0");
      const m = missions.find((x) => x.startsWith(n));
      reply = m ? "opened mission " + m : "no mission " + n + " — try ls missions";
    } else if (cmd === "clear") {
      out.textContent = "";
      return;
    } else {
      reply = 'command not found: ' + cmd + " — try help";
    }
    out.textContent = "detective@lab:~$ " + cmd + "\n" + reply;
  });
})();

/* ---- LLM Pipeline Explorer: toy tokenizer ---- */
(function () {
  const form = document.getElementById("tokForm");
  const input = document.getElementById("tokIn");
  const out = document.getElementById("tokOut");
  if (!form || !input || !out) return;

  const prefixes = ["un", "re", "pre", "dis", "non", "over"];
  const suffixes = ["able", "ible", "ing", "tion", "ness", "ment", "ly", "ed", "er", "es", "s"];

  function idFor(piece) {
    let h = 2166136261;
    for (let i = 0; i < piece.length; i++) {
      h ^= piece.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h) % 30000 + 100;
  }

  function tokenize(word) {
    const w = word.toLowerCase().trim();
    if (!w) return [];
    const parts = [];
    let rest = w;

    const pre = prefixes.find((p) => rest.length > p.length + 1 && rest.startsWith(p));
    if (pre) {
      parts.push(pre);
      rest = rest.slice(pre.length);
    }

    let suf = null;
    for (const s of suffixes) {
      if (rest.length > s.length + 1 && rest.endsWith(s)) {
        suf = s;
        break;
      }
    }
    if (suf) {
      parts.push(rest.slice(0, rest.length - suf.length));
      parts.push(suf);
    } else {
      parts.push(rest);
    }
    return parts;
  }

  function render() {
    const parts = tokenize(input.value);
    out.textContent = parts.length
      ? parts.map((p) => p + "#" + idFor(p)).join("")
      : "type a word to split into tokens";
  }

  input.addEventListener("input", render);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
  render();
})();

/* ---- Leave a note: opens the mail app ---- */
(function () {
  const form = document.getElementById("noteForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("noteName").value.trim() || "a visitor";
    const body = document.getElementById("noteBody").value.trim();
    const subject = encodeURIComponent("Hello from " + name + " — portfolio note");
    const mail = "mailto:dlcharan08@gmail.com?subject=" + subject + "&body=" + encodeURIComponent(body);
    window.location.href = mail;
  });
})();
