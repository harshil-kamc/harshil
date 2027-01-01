import { responsiveSources } from "../utils/projectSeo";
import React from "react";
import "./ChromaGrid.css";

export interface ChromaItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  category?: string;
  role?: string;
  meta?: string;
  tags?: string[];
  href?: string;
  github?: string;
}

export interface ChromaGridProps {
  items: ChromaItem[];
  columns?: number;
  minCardWidth?: number;
  gap?: number;
  cardRadius?: number;
  grayscale?: number;
  dim?: number;
  theme?: "dark" | "light";
  frame?: boolean;
  className?: string;
  onItemClick?: (item: ChromaItem) => void;
}

export function ChromaGrid({
  items,
  columns = 1,
  minCardWidth = 280,
  gap = 14,
  cardRadius = 18,
  grayscale = 0.2,
  dim = 0.05,
  theme = "dark",
  frame = true,
  className = "",
  onItemClick,
}: ChromaGridProps) {
  const style = {
    "--cg-columns": String(columns),
    "--cg-min-card-width": `${minCardWidth}px`,
    "--cg-gap": `${gap}px`,
    "--cg-radius": `${cardRadius}px`,
    "--cg-grayscale": String(grayscale),
    "--cg-dim": String(dim),
  } as React.CSSProperties;

  return (
    <div
      className={`chroma-grid ${theme === "light" ? "chroma-grid--light" : "chroma-grid--dark"} ${frame ? "chroma-grid--frame" : ""} ${className}`.trim()}
      style={style}
      role="list"
      aria-label="Projects"
    >
      {items.map((item) => (
        <article key={item.id} className="chroma-grid__card" role="listitem">
          <button
            type="button"
            className="chroma-grid__card-hit"
            onClick={() => onItemClick?.(item)}
            aria-label={`Open ${item.title} details`}
          >
            <div className="chroma-grid__media">
              <img
                src={item.image} srcSet={responsiveSources(item.image)} sizes="(max-width: 768px) 90vw, 500px"
                alt={item.title}
                loading={item.image.startsWith("/") ? "eager" : "lazy"}
                decoding="async"
                className="chroma-grid__image"
              />
              <div className="chroma-grid__media-overlay" aria-hidden="true" />
              {item.category && <span className="chroma-grid__badge">{item.category}</span>}
            </div>

            <div className="chroma-grid__body">
              <div className="chroma-grid__heading">
                <h3 className="chroma-grid__title">{item.title}</h3>
                {item.role && <p className="chroma-grid__role">{item.role}</p>}
              </div>

              {item.description && <p className="chroma-grid__description">{item.description}</p>}

              {item.meta && <p className="chroma-grid__meta">{item.meta}</p>}

              {item.tags && item.tags.length > 0 && (
                <div className="chroma-grid__tags" aria-label="Technologies">
                  {item.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="chroma-grid__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <span className="chroma-grid__cta">View details</span>
            </div>
          </button>
        </article>
      ))}
    </div>
  );
}

export default ChromaGrid;
