// KuroLab Web Panel — Flash Intro Splash Screen
(function (global) {
  const KuroWeb = (global.KuroWeb = global.KuroWeb || {});

  function render() {
    return `
  <div class="kl-splash" id="kl-splash" aria-hidden="true">
    <div class="kl-splash-ring"></div>
    <div class="kl-splash-lockup">
      <svg class="kl-splash-mascot" viewBox="60 90 392 350" xmlns="http://www.w3.org/2000/svg" aria-label="KuroLab">
        <path class="kl-m-tail" d="M282,418 C348,426 392,402 388,366 C386,350 366,352 366,368 C366,388 338,402 282,394 Z" fill="#18181b"/>
        <path d="M188,340 C172,388 182,428 248,428 C314,428 326,388 308,340 Z" fill="#18181b"/>
        <g stroke="#18181b" stroke-width="6.5" stroke-linecap="round">
          <line x1="128" y1="278" x2="72" y2="270"/>
          <line x1="132" y1="302" x2="80" y2="320"/>
          <line x1="384" y1="278" x2="440" y2="270"/>
          <line x1="380" y1="302" x2="432" y2="320"/>
        </g>
        <path d="M150,186 C140,126 154,94 180,104 C202,112 218,134 228,150 C246,146 266,146 284,150 C294,134 310,112 332,104 C358,94 372,126 362,186 C392,216 400,256 388,298 C374,344 324,366 256,366 C188,366 138,344 124,298 C112,256 120,216 150,186 Z" fill="#09090b"/>
        <g class="kl-m-eyes">
          <ellipse cx="196" cy="252" rx="50" ry="58" fill="#ffffff"/>
          <ellipse cx="316" cy="252" rx="50" ry="58" fill="#ffffff"/>
          <g class="kl-m-pupils">
            <ellipse cx="218" cy="258" rx="25" ry="33" fill="#09090b"/>
            <circle cx="209" cy="244" r="10" fill="#ffffff"/>
            <ellipse cx="338" cy="258" rx="25" ry="33" fill="#09090b"/>
            <circle cx="329" cy="244" r="10" fill="#ffffff"/>
          </g>
        </g>
        <circle cx="256" cy="370" r="12" fill="#f59e0b" stroke="#09090b" stroke-width="4"/>
      </svg>
      <div class="kl-splash-copy">
        <div class="kl-splash-title" aria-label="KuroLab"><span class="kl-ch" style="--i:0">K</span><span class="kl-ch" style="--i:1">u</span><span class="kl-ch" style="--i:2">r</span><span class="kl-ch" style="--i:3">o</span><span class="kl-ch" style="--i:4">L</span><span class="kl-ch" style="--i:5">a</span><span class="kl-ch" style="--i:6">b</span></div>
        <div class="kl-splash-sub">Chibi Coding Companions &middot; Antigravity Theme Studio</div>
        <div class="kl-splash-line"><div class="kl-splash-line-fill"></div></div>
      </div>
    </div>
  </div>`;
  }

  function mount() {
    const sp = document.getElementById('kl-splash');
    if (!sp) return;
    let finished = false;
    function closeSplash() {
      if (finished) return;
      finished = true;
      clearTimeout(t);
      sp.classList.add('is-leaving');
      setTimeout(() => sp.classList.add('is-done'), 740);
    }
    const t = setTimeout(closeSplash, 2020);
    sp.addEventListener('click', closeSplash);
  }

  KuroWeb.SplashScreen = { render, mount };
})(window);
