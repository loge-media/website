// Runs in the head: the chosen appearance is there before anything is drawn.
try {
  const choice = localStorage.getItem("loge.theme");
  if (["light", "dark"].includes(choice))
    document.documentElement.style.colorScheme = choice;
} catch {}
