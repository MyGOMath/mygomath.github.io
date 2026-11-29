(() => {
  const current = document.documentElement.lang;
  const supported = ["en", "zh-CN"];
  const requested = new URLSearchParams(location.search).get("lang");
  let preferred = supported.includes(requested) ? requested : null;

  try {
    if (preferred) {
      localStorage.setItem("amm-language", preferred);
    } else if (current === "en") {
      // The root chooses a language. A direct visit to /zh-cn/ opens that edition.
      const saved = localStorage.getItem("amm-language");
      if (supported.includes(saved)) preferred = saved;
    }
  } catch {
    // The switch links carry the choice even when browser storage is unavailable.
  }

  if (!preferred && current === "en") {
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
    const match = languages.find(tag => /^(en|zh)(-|$)/i.test(tag));
    preferred = match && /^zh/i.test(match) ? "zh-CN" : "en";
  }

  if (preferred && preferred !== current) {
    const alternate = document.querySelector(`link[hreflang="${preferred}"]`);
    const target = new URL(alternate.href);
    target.search = location.search;
    target.hash = location.hash;
    location.replace(target.href);
  }
})();
