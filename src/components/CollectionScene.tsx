import type { RefObject } from 'react';
import { COLLECTIONS, type Collection, type Product } from '../data/catalog';
import { asset } from '../lib/assets';
import { fmt } from '../lib/format';

export interface CollectionSceneRefs {
  sceneRef: RefObject<HTMLElement | null>;
  bgARef: RefObject<HTMLDivElement | null>;
  bgBRef: RefObject<HTMLDivElement | null>;
  bgBanARef: RefObject<HTMLImageElement | null>;
  bgBanBRef: RefObject<HTMLImageElement | null>;
  colContentRef: RefObject<HTMLDivElement | null>;
  bagZoneRef: RefObject<HTMLButtonElement | null>;
  bagCapRef: RefObject<HTMLDivElement | null>;
}

const FIRST_BANNER = asset(COLLECTIONS[0].banner);

/**
 * Collection scene. The two banner <img> elements are rendered with a
 * CONSTANT src: the App changes their src imperatively when a collection
 * switches (setLayer), exactly like the vanilla build, so React never
 * overwrites a mid-slide src. All copy is rendered from `col`.
 */
export function CollectionScene({
  col,
  featured,
  thumbs,
  onPrev,
  onNext,
  onOpenProduct,
  onExplore,
  refs,
}: {
  col: Collection;
  featured: Product;
  thumbs: Product[];
  onPrev: () => void;
  onNext: () => void;
  onOpenProduct: (id: string, chip: HTMLElement | null) => void;
  onExplore: () => void;
  refs: CollectionSceneRefs;
}) {
  return (
    <section
      className="scene scene-col active shown"
      id="sceneCol"
      aria-label="Collection scene"
      ref={refs.sceneRef}
    >
      <div className="bg-layer on" id="bgA" ref={refs.bgARef}>
        <img className="bg-banner" id="bgBanA" src={FIRST_BANNER} alt={col.bannerAlt} ref={refs.bgBanARef} />
      </div>
      <div className="bg-layer" id="bgB" ref={refs.bgBRef}>
        <img className="bg-banner" id="bgBanB" src={FIRST_BANNER} alt="" ref={refs.bgBanBRef} />
      </div>
      <div className="scene-shade" />
      <div className="giant-col" aria-hidden="true">
        {col.giant}
      </div>
      <div className="col-left" id="colContent" ref={refs.colContentRef}>
        <p className="scene-eyebrow rise" style={{ '--d': '.05s' } as React.CSSProperties}>
          Nº {col.no} — Collection
        </p>
        <h1 className="col-title rise" style={{ '--d': '.15s' } as React.CSSProperties}>
          {col.nameA}
          <br />
          <em>{col.nameB}</em>
        </h1>
        <p className="col-slogan rise" style={{ '--d': '.28s' } as React.CSSProperties}>
          {col.slogan}
        </p>
        <p className="col-tag rise" style={{ '--d': '.38s' } as React.CSSProperties}>
          {col.desc}
        </p>
        <div className="rise" style={{ '--d': '.5s' } as React.CSSProperties}>
          <button className="explore-btn" type="button" onClick={onExplore}>
            Explore collection <span className="arr">→</span>
          </button>
        </div>
      </div>
      <button
        className="bag-zone"
        id="bagZone"
        type="button"
        aria-label="View the signature bag of this collection"
        ref={refs.bagZoneRef}
        onClick={onExplore}
      />
      <div className="bag-cap rise" style={{ '--d': '.62s' } as React.CSSProperties} ref={refs.bagCapRef}>
        <span className="fn">{featured.name}</span>
        <span className="fp">{fmt(featured.price)}</span>
        <button className="fv" type="button" onClick={onExplore}>
          Tap the bag to view details
        </button>
      </div>
      <div className="col-bottom">
        <div className="col-pager" aria-label="Switch collection">
          <button className="arrow-btn" type="button" aria-label="Previous collection" onClick={onPrev}>
            ←
          </button>
          <span className="count">
            <span>{col.no}</span> <small>/ 03</small>
          </span>
          <button className="arrow-btn" type="button" aria-label="Next collection" onClick={onNext}>
            →
          </button>
          <span className="drag-hint" aria-hidden="true">
            Drag to explore
          </span>
        </div>
        <div className="col-thumbs rise" style={{ '--d': '.6s' } as React.CSSProperties} aria-label="Bags in this collection">
          {thumbs.map((p) => (
            <button
              key={p.id}
              className="thumb"
              type="button"
              aria-label={`View details of ${p.name}`}
              onClick={(e) => onOpenProduct(p.id, e.currentTarget.querySelector('img'))}
            >
              <img src={asset(p.img)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
