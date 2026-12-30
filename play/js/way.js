// Runs before anything is painted: a link that leads into the game never shows the plain page first.
if (/[?&](mode|game)\b/.test(location.search) || /^#b=/.test(location.hash)) document.documentElement.classList.remove('reading');
