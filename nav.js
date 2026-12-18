(() => {
  const anchorLinks = Array.from(
    document.querySelectorAll('.nav-list a[href^="#"]')
  );
  if (anchorLinks.length === 0) return;

  const sections = anchorLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      return target ? { id, link, target } : null;
    })
    .filter(Boolean);

  if (sections.length === 0) return;

  let suppressObserverUntil = 0;

  const setActive = (activeId) => {
    for (const { id, link, target } of sections) {
      const isMatch = id === activeId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
      target.classList.toggle('is-highlighted', isMatch);
    }
  };

  const syncFromHash = () => {
    const hashId = window.location.hash.slice(1);
    const hasMatch = sections.some((item) => item.id === hashId);
    if (hasMatch) {
      suppressObserverUntil = Date.now() + 700;
      setActive(hashId);
      return true;
    }
    return false;
  };

  for (const { id, link } of sections) {
    link.addEventListener('click', () => {
      suppressObserverUntil = Date.now() + 700;
      setActive(id);
    });
  }

  // Also highlight immediately when in-page CTA links point to a tracked section
  const extraSectionLinks = Array.from(
    document.querySelectorAll('a[href^="#"]:not(.nav-list a)')
  );
  for (const link of extraSectionLinks) {
    const targetId = link.getAttribute('href').slice(1);
    if (sections.some((item) => item.id === targetId)) {
      link.addEventListener('click', () => {
        suppressObserverUntil = Date.now() + 700;
        setActive(targetId);
      });
    }
  }

  window.addEventListener('hashchange', syncFromHash);

  if (!syncFromHash()) {
    setActive(sections[0].id);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < suppressObserverUntil) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    for (const { target } of sections) {
      observer.observe(target);
    }
  }
})();
