// The shield from the JainAssure logo, used as the site's one recurring shape:
// it holds the cover finder on the home page and crops photos elsewhere.

// Starts halfway down the left side so the outline's seam falls on a straight edge.
const SHIELD = 'M8 160V262C8 360 92 434 200 476C308 434 392 360 392 262V56C318 52 250 36 200 4C150 36 82 52 8 56V160Z'
const SHIELD_UNIT =
  'M.5 0C.375 .067 .205 .1 .02 .108V.546C.02 .75 .23 .904 .5 1C.77 .904 .98 .75 .98 .546V.108C.795 .1 .625 .067 .5 0Z'

// Solid white shield with the logo's outline drawn around it.
export function ShieldBackdrop() {
  return (
    <svg className="shield-bg" viewBox="-14 -14 428 508" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="shield-bg__line" d={SHIELD} pathLength="1" />
      <path className="shield-bg__fill" d={SHIELD} />
    </svg>
  )
}

// Referenced from CSS as clip-path: url(#shield-clip).
export function ShieldClipDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <clipPath id="shield-clip" clipPathUnits="objectBoundingBox">
          <path d={SHIELD_UNIT} />
        </clipPath>
      </defs>
    </svg>
  )
}
