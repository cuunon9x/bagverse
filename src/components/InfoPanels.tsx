import { COLLECTIONS, SOON } from '../data/catalog';
import type { PanelName } from '../state/store';

const KICKER_STYLE: React.CSSProperties = {
  fontSize: '.75rem',
  letterSpacing: '.34em',
  textTransform: 'uppercase',
  color: 'var(--gold)',
  margin: '0 0 1rem',
};

export function InfoPanels({
  panel,
  onClose,
  onGotoCol,
  onPanel,
}: {
  panel: PanelName;
  onClose: () => void;
  onGotoCol: (index: number) => void;
  onPanel: (name: Exclude<PanelName, null>) => void;
}) {
  const kicker =
    panel === 'collections'
      ? 'BAGVERSE — Collections'
      : panel === 'atelier'
        ? 'BAGVERSE — Atelier'
        : panel === 'journal'
          ? 'BAGVERSE — Journal'
          : panel === 'boutiques'
            ? 'BAGVERSE — Boutiques'
            : 'BAGVERSE — Menu';

  return (
    <div className={`panel${panel ? ' open' : ''}`} aria-hidden={panel ? 'false' : 'true'}>
      <div className="panel-inner">
        <div className="panel-head">
          <span className="pt">{kicker}</span>
          <button className="icon-btn" type="button" aria-label="Close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div>
          {panel === 'collections' && (
            <>
              <p className="kicker" style={KICKER_STYLE}>
                The BAGVERSE universe
              </p>
              <h2>
                Six collections, <em>six colours</em>
              </h2>
              <p className="lead">
                The first three collections are open. Choose one to step into its world — the
                whole scene, its light and its colour will turn with it.
              </p>
              <div className="col-list">
                {COLLECTIONS.map((c, i) => (
                  <button
                    key={c.id}
                    className="col-row live"
                    type="button"
                    onClick={() => onGotoCol(i)}
                  >
                    <span className="dot" style={{ background: c.dot }} />
                    <span className="nm">{c.full}</span>
                    <span className="tone">{c.tone}</span>
                    <span className="st">Enter the scene →</span>
                  </button>
                ))}
                {SOON.map((c) => (
                  <div key={c.full} className="col-row soon">
                    <span className="dot" style={{ background: c.dot }} />
                    <span className="nm">{c.full}</span>
                    <span className="tone">{c.tone}</span>
                    <span className="st">Coming soon</span>
                  </div>
                ))}
              </div>
            </>
          )}
          {panel === 'atelier' && (
            <>
              <p className="kicker" style={KICKER_STYLE}>
                Craftsmanship
              </p>
              <h2>
                From a hide of leather to <em>a work of art</em>
              </h2>
              <p className="lead">
                Every BAGVERSE collection passes through the same atelier, the same pair of hands
                and the same standard: no detail is allowed to be careless.
              </p>
              <div className="craft-list">
                <div className="craft-row">
                  <span className="no">01</span>
                  <h3>Selecting the leather</h3>
                  <p>
                    Only the back of the hide — the tightest, most even grain — of
                    vegetable-tanned Italian calf is kept. Every hide is inspected under raking
                    light to rule out the smallest natural scar.
                  </p>
                </div>
                <div className="craft-row">
                  <span className="no">02</span>
                  <h3>Hand stitching</h3>
                  <p>
                    Two needles, one waxed thread, 214 saddle stitches per bag. A hand seam
                    cannot run like a machine seam — break one stitch and the line still holds.
                  </p>
                </div>
                <div className="craft-row">
                  <span className="no">03</span>
                  <h3>Finishing</h3>
                  <p>
                    Edges are sanded, dyed and polished in five passes. The 24k gold-plated
                    hardware is fitted last, checked for how it catches the light, before the
                    bag is numbered and boxed.
                  </p>
                </div>
              </div>
              <div className="stats">
                <div className="stat">
                  <div className="num">100%</div>
                  <div className="lbl">Full-grain Italian calfskin</div>
                </div>
                <div className="stat">
                  <div className="num">214</div>
                  <div className="lbl">Hand stitches per bag</div>
                </div>
                <div className="stat">
                  <div className="num">48h</div>
                  <div className="lbl">Of handcraft per piece</div>
                </div>
              </div>
            </>
          )}
          {panel === 'journal' && (
            <>
              <p className="kicker" style={KICKER_STYLE}>
                Notes from the house
              </p>
              <h2>
                Notes from <em>the atelier</em>
              </h2>
              <div className="journal-list">
                <article className="journal-row">
                  <p className="jd">November · 2026</p>
                  <h3>Why we began with a sheet of flying silk</h3>
                  <p>
                    All three Autumn – Winter 2026 collections start from a single image: silk
                    caught by the wind. The story of how one movement became the silhouette of
                    nine bags.
                  </p>
                </article>
                <article className="journal-row">
                  <p className="jd">October · 2026</p>
                  <h3>214 stitches, and why we refuse the machine</h3>
                  <p>
                    Saddle stitching is ten times slower, but a hand seam never runs. Notes from
                    the master craftsman’s bench.
                  </p>
                </article>
                <article className="journal-row">
                  <p className="jd">September · 2026</p>
                  <h3>Three colours, one mood board</h3>
                  <p>
                    Wine red, emerald green and ivory white — the journey of choosing the first
                    three tones of the BAGVERSE universe, from a dye house in Italy back to the
                    atelier.
                  </p>
                </article>
              </div>
            </>
          )}
          {panel === 'boutiques' && (
            <>
              <p className="kicker" style={KICKER_STYLE}>
                Private salons
              </p>
              <h2>
                Meet BAGVERSE <em>in person</em>
              </h2>
              <p className="lead">
                BAGVERSE has no high-street stores. Each salon receives guests by private
                appointment, so every bag is introduced the way it deserves — in quiet, in the
                right light, with time enough.
              </p>
              <div className="boutique-grid">
                <div className="boutique">
                  <h3>Hanoi</h3>
                  <p>
                    Private salon, city centre.
                    <br />
                    By appointment, Tuesday – Saturday.
                    <br />
                    <br />
                    <a href="mailto:atelier@bagverse.example">Book by email</a>
                  </p>
                </div>
                <div className="boutique">
                  <h3>Ho Chi Minh City</h3>
                  <p>
                    Private salon, city centre.
                    <br />
                    By appointment, Tuesday – Saturday.
                    <br />
                    <br />
                    <a href="mailto:atelier@bagverse.example">Book by email</a>
                  </p>
                </div>
                <div className="boutique">
                  <h3>Online</h3>
                  <p>
                    A private video presentation with a specialist of the house.
                    <br />
                    <br />
                    <a href="mailto:atelier@bagverse.example">atelier@bagverse.example</a>
                  </p>
                </div>
              </div>
              <p className="lead" style={{ marginTop: '2.2rem', fontSize: '.85rem' }}>
                BAGVERSE lookbook imagery is AI-generated — this is a concept website.
              </p>
            </>
          )}
          {panel === 'menu' && (
            <>
              <h2>Navigation</h2>
              <div className="col-list">
                {(
                  [
                    ['collections', 'Collections'],
                    ['atelier', 'Atelier'],
                    ['journal', 'Journal'],
                    ['boutiques', 'Boutiques'],
                  ] as const
                ).map(([name, label]) => (
                  <button
                    key={name}
                    className="col-row live"
                    type="button"
                    onClick={() => onPanel(name)}
                  >
                    <span className="nm">{label}</span>
                    <span className="st">Open →</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
