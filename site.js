const players = [...document.querySelectorAll("audio")];
for (const player of players) {
  player.addEventListener("play", () => {
    for (const other of players) {
      if (other !== player) other.pause();
    }
  });
}

// Some static hosts stream media without a usable byte range. Keep native
// playback, and use a local copy for seeking only when that range is absent.
for (const player of document.querySelectorAll(".recitation-detail-grid video, .recitation-detail-grid audio")) {
  player.addEventListener("playing", async () => {
    if (player.seekable.length && player.seekable.end(player.seekable.length - 1) > 0) return;

    const original = player.currentSrc;
    try {
      const response = await fetch(original);
      if (!response.ok) return;
      const file = await response.blob();
      if (!file.size || player.currentSrc !== original) return;

      const position = player.currentTime;
      const resume = !player.paused && !player.ended;
      const local = URL.createObjectURL(file);
      const restorePosition = () => {
        player.currentTime = Math.min(position, player.duration);
        if (resume) player.play().catch(() => {});
      };
      const restoreOriginal = () => {
        player.removeEventListener("loadedmetadata", restorePosition);
        URL.revokeObjectURL(local);
        player.addEventListener("loadedmetadata", restorePosition, { once: true });
        player.src = original;
      };
      player.addEventListener("error", restoreOriginal, { once: true });
      player.addEventListener("loadedmetadata", restorePosition, { once: true });
      player.src = local;
    } catch {
      // The original stream remains available if the extra request fails.
    }
  }, { once: true });
}

const copyButton = document.querySelector("[data-copy-link]");
if (copyButton && navigator.clipboard) {
  const status = document.querySelector("[data-share-status]");
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(new URL(location.pathname, location.origin).href);
      copyButton.textContent = "پیوند کپی شد";
      status.textContent = "پیوند دکلمه کپی شد.";
    } catch {
      status.textContent = "برای اشتراک‌گذاری، نشانی را از نوار مرورگر کپی کنید.";
      copyButton.textContent = "پیوند را از نوار نشانی کپی کنید";
    }
  });
}
