if (self === top) location.replace(`/${/[?&](mode|game)\b/.test(location.search) ? location.search : '?game'}${location.hash}`);
