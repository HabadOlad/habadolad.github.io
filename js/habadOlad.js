document.addEventListener("DOMContentLoaded", () => {
  // --- 1. STATUS BAR LOGIC (Runs on ALL pages) ---
  const locationBar = document.querySelector(".location");

  if (locationBar) {
    const path = window.location.pathname;

    switch (true) {
      case path.includes("/blog"):
        locationBar.innerHTML =
          "LOCATION: BLOG... YOU ARE NOW READING THE MUSINGS OF A GENIUS.";
        break;
      case path.includes("/portfolio"):
        locationBar.innerHTML =
          "LOCATION: PORTFOLIO... HABAD'S STORAGE VAULT & LABORATORY ARCHIVES.";
        break;
      case path.includes("/contact"):
        locationBar.innerHTML =
          "LOCATION: TRANSMISSION ROOM... LEAVE A MESSAGE FOR THE MASTERMIND.";
        break;
      case path.includes("/about"):
        locationBar.innerHTML =
          "LOCATION: DOSSIER... ENQUIRING ABOUT THE FINE GENTLEMAN WHO RUNS THIS SITE.";
        break;
      default:
        locationBar.innerHTML =
          "LOCATION: BRIDGE... YOU ARE ABOARD. PLEASE KEEP YOUR LIMBS INSIDE THE WEBSITE!";
        break;
    }
  }

  function printOutput(htmlContent) {
    outputEl.innerHTML += htmlContent;
    outputEl.scrollTop = outputEl.scrollHeight; // Automatically scrolls terminal to the latest line
  }

  function printLine(text) {
    const line = document.createElement("div");
    line.textContent = text;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function updateClock() {
    const clockEl = document.getElementById("clock");
    const now = new Date(); // 1. the current moment
    const date = now.toLocaleDateString("en-GB"); // 2. "15/12/2026"
    const time = now.toLocaleTimeString("en-GB"); // 3. "07:44:12"
    clockEl.textContent = `${date} ${time}`; // 4. "15/12/2026 07:44:12"
  }

  // --- 2. TERMINAL LOGIC (Only runs if elements exist) ---
  const inputEl = document.getElementById("input");
  const outputEl = document.getElementById("output");
  const nameprompt = document.getElementById("nameprompt");
  const terminalEl = document.getElementById("terminal");

  if (inputEl && outputEl && nameprompt && terminalEl) {
    let playerName = "";
    nameprompt.textContent = "Identify yourself sir/madam.... ";
    inputEl.focus({ preventScroll: true });

    terminalEl.addEventListener("click", function () {
      inputEl.focus();
    });

    inputEl.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        let inputText = inputEl.value.trim();

        if (playerName === "") {
          if (inputText === "") return;

          playerName = inputText;
          inputEl.value = "";

          outputEl.innerHTML += `<div>You register as <strong>"${playerName}."</strong> The terminal hums in acknowledgment. Welcome to Habad Olad's corner of the net—Watch your step. The cables on the floor are, for the most part, decorative."</div><br />`;
          outputEl.innerHTML += `<div>So ${playerName}, type HELP, PORTFOLIO, BLOG, ABOUT, CONTACT....or PLAY </div><br />`;

          nameprompt.innerHTML = "$> ";
        }
      }
    });

    // Initial output setup
    outputEl.innerHTML += `<pre class="welcome-art welcome-art-desktop">${String.raw`
                                                                                                  
    ░░▒█▐████ ░░▒██████ ░░▒████▄  ░░▒██████ ░░▒████▄        ░░▒██████▄ ░░▒█▌      ░░▒██████ ░░▒████▄  
    ░▒▒█▐████ ░▒▒██▌███ ░▒▒█▌███▌ ░▒▒██▌███ ░▒▒█▀████       ░▒▒██▌████ ░▒▒█▌      ░▒▒██▌███ ░▒▒█▀████ 
    ░▒███████ ░▒███▌███ ░▒██▌██▀  ░▒███▌███ ░▒██ ▐███▌      ░▒███▌████ ░▒██▌      ░▒███▌███ ░▒██ ▐███▌
    ▒▒██▐████ ▒▒███████ ▒▒█████▄  ▒▒███████ ▒▒██ ▐███▌      ▒▒███▌████ ▒▒██▌▄▄▄▄  ▒▒███████ ▒▒██ ▐███▌
    ▒███▐████ ▒████▌███ ▒███▌███▌ ▒████▌███ ▒███▄████       ▒████▌████ ▒███▌▀███▌ ▒████▌███ ▒███▄████ 
    ████▐████ █████▌███ ███████▀  █████▌███ ███████▀        ▀████████▀ █████████▌ █████▌███ ███████▀  `}</pre><br />`;

    outputEl.innerHTML += `
  <div style="display: flex; justify-content: center;">
    <pre class="welcome-art welcome-art-mobile">${String.raw`
 ▄ .▄ ▄▄▄· ▄▄▄▄·  ▄▄▄· ·▄▄▄▄      
██▪▐█▐█ ▀█ ▐█ ▀█▪▐█ ▀█ ██▪ ██     
██▀▐█▄█▀▀█ ▐█▀▀█▄▄█▀▀█ ▐█· ▐█▌    
██▌▐▀▐█ ▪▐▌██▄▪▐█▐█ ▪▐▌██. ██     
▀▀▀ · ▀  ▀ ·▀▀▀▀  ▀  ▀ ▀▀▀▀▀•     
          ▄▄▌   ▄▄▄· ·▄▄▄▄        
          ██•  ▐█ ▀█ ██▪ ██       
     ▄█▀▄ ██▪  ▄█▀▀█ ▐█· ▐█▌      
    ▐█▌.▐▌▐█▌▐▌▐█ ▪▐▌██. ██       
     ▀█▄▀▪.▀▀▀  ▀  ▀ ▀▀▀▀▀•       `}</pre>
  </div><br />`;

    outputEl.innerHTML += `<div>You stand before a glowing CRT monitor humming quietly in a dark room. On screen: a live portfolio session waiting for input.</div><br />`;
    outputEl.innerHTML += `<div>The screen blinks: <strong>[<span id="clock" aria-live="off"></span>]</strong></div><br />`;

    updateClock(); // run it once now, so the time shows straight away
    setInterval(updateClock, 1000); // then run it again every 1000 ms (1 second)

    outputEl.innerHTML += `<div>The terminal hums, cursor blinking expectantly on the glass. What would you like to do?</div><br />`;
    outputEl.innerHTML += `
    <div class="exits">
      Beside the keyboard lies a crumpled
      <a href="/assets/cv/HabadOlad.pdf" target="_blank" rel="noopener">LEAFLET [CV]</a>.
      Two cards are taped to the edge of the monitor:
      <a href="https://github.com/HabadOlad" target="_blank" rel="noopener">[GITHUB]</a> and
      <a href="https://www.linkedin.com/in/habad-olad/" target="_blank" rel="noopener">[LINKEDIN]</a>.
      There is a small <a href="mailto:habadolad@outlook.com" id="email-link">MAILBOX [EMAIL]</a> here.
    </div><br />`;
  }
});

const navigationBar = document.querySelector(".navbar");
navigationBar.innerHTML = `
<a href="../index.html">[0] Home</a>
<a href="../blog/">[1] Blog</a>
<a href="../portfolio/">[2] Portfolio</a>
<a href="../about/">[3] About</a>
<a href="../contact/">[4] Contact</a>
<a href="https://habadolad.com/the-eerie-estate/" target="_blank">[5] Play</a>
`;
