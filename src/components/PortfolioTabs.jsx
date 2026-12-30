import { useEffect, useRef, useState } from "react";

function sectionFromHash(sections) {
  const id = window.location.hash.slice(1);
  return sections.find((section) => section.id === id || section.anchors?.includes(id))?.id
    ?? sections[0].id;
}

export function PortfolioTabs({ sections }) {
  const region = useRef(null);
  const tabList = useRef(null);
  const [activeId, setActiveId] = useState(() => sectionFromHash(sections));

  useEffect(() => {
    function syncActiveTab() {
      setActiveId(sectionFromHash(sections));
    }

    window.addEventListener("hashchange", syncActiveTab);
    window.addEventListener("popstate", syncActiveTab);
    return () => {
      window.removeEventListener("hashchange", syncActiveTab);
      window.removeEventListener("popstate", syncActiveTab);
    };
  }, [sections]);

  function activateTab(id) {
    if (id === activeId) return;

    window.history.pushState(null, "", `#${id}`);
    setActiveId(id);

    if (region.current.getBoundingClientRect().top < 0) {
      region.current.scrollIntoView({ block: "start" });
    }
  }

  function handleTabKey(event, index) {
    const lastIndex = sections.length - 1;
    let nextIndex;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case "ArrowRight":
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    activateTab(sections[nextIndex].id);
    tabList.current.children[nextIndex].focus({ preventScroll: true });
  }

  return (
    <div ref={region}>
      <div className="portfolio-tablist" role="tablist" aria-label="Portfolio sections" ref={tabList}>
        {sections.map(({ id, title }, index) => (
          <button
            key={id}
            id={`tab-${id}`}
            role="tab"
            type="button"
            aria-selected={id === activeId}
            aria-controls={id}
            tabIndex={id === activeId ? 0 : -1}
            onClick={() => activateTab(id)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            {title}
          </button>
        ))}
      </div>
      {sections.map(({ id, title, content }) => (
        <section
          key={id}
          id={id}
          className="portfolio-panel"
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          hidden={id !== activeId}
          tabIndex={0}
        >
          <h2>{title}</h2>
          {content}
        </section>
      ))}
    </div>
  );
}
