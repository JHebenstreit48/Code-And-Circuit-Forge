import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Cards from "@/components/Portfolio/PortfolioCards";
import { usePortfolioCards } from "@/hooks/usePortfolioCards";
import { IPortfolioCard } from "@/types/portfolio";

const GROUP_ORDER: NonNullable<IPortfolioCard["group"]>[] = [
  "Current Projects",
  // "Planned Projects",
  "Early Projects",
];

export default function Portfolio() {
  const { cards, loading, error } = usePortfolioCards();
  const groupsPresent = cards.some((p) => p.group);
  const { hash } = useLocation();

  useEffect(() => {
    if (loading || !hash) return;

    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return;

      el.scrollIntoView({ behavior: "smooth", block: "center" });

      // Pulse styles live in PortfolioCards.scss (.card.is-targeted)
      el.classList.remove("is-targeted");
      void el.offsetWidth; // restarts the pulse if the same card is targeted again
      el.classList.add("is-targeted");
      el.addEventListener(
        "animationend",
        () => el.classList.remove("is-targeted"),
        { once: true },
      );
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, loading, cards]);

  return (
    <main className="portfolio" aria-labelledby="portfolio-title">
      <h1 id="portfolio-title" className="pageHeader">
        Portfolio
      </h1>

      {loading && <p className="portfolioStatus">Loading projects…</p>}
      {error && <p className="portfolioStatus">{error}</p>}

      {!loading &&
        !error &&
        (!groupsPresent ? (
          <div className="cardContainer">
            <div className="row">
              {cards.map((project) => (
                <Cards key={project.id} {...project} />
              ))}
            </div>
          </div>
        ) : (
          <div className="cardContainer">
            {GROUP_ORDER.map((group) => {
              const items = cards.filter((p) => p.group === group);
              if (!items.length) return null;
              const isCompact = group === "Early Projects";
              return (
                <section
                  key={group}
                  className="group"
                  aria-labelledby={`group-${group}`}
                >
                  <h2 id={`group-${group}`} className="groupTitle">
                    {group}
                  </h2>
                  <div className={`row ${isCompact ? "row--compact" : ""}`}>
                    {items.map((project) => (
                      <Cards key={project.id} {...project} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ))}
    </main>
  );
}