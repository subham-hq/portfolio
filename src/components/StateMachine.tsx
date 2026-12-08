/**
 * ORDER LIFECYCLE — OrderFlow v2.0
 *
 * A static diagram of the transition tables in orderflow/models.py:
 *
 *   STAFF_TRANSITIONS  = { pending:  (approved, rejected),
 *                          approved: (fulfilled, cancelled) }
 *   CLIENT_TRANSITIONS = { pending:  (cancelled,) }
 *
 * If those tables change, this drawing has to change with them. It is plain
 * SVG rendered on the server: no script, no animation, and it inherits the
 * page's colours and typeface, so it is correct in both themes and in print.
 */

type Point = { x: number; y: number };

const NODE_R = 7;
/** Terminal states carry a second ring, the usual state-diagram convention. */
const RING_R = 11;
const GAP = 5;
const HEAD = 7;

const NODES = {
  pending: { x: 70, y: 110, terminal: false },
  approved: { x: 290, y: 110, terminal: false },
  fulfilled: { x: 510, y: 110, terminal: true },
  rejected: { x: 290, y: 200, terminal: true },
  cancelled: { x: 510, y: 30, terminal: true },
} as const;

type State = keyof typeof NODES;

const STRAIGHT: [State, State][] = [
  ["pending", "approved"],
  ["approved", "fulfilled"],
  ["pending", "rejected"],
  ["approved", "cancelled"],
];

const radius = (s: State) => (NODES[s].terminal ? RING_R : NODE_R);

/** A V-shaped head at `tip`, pointing along the unit vector `d`. */
function arrowHead(tip: Point, d: Point): string {
  const n = { x: -d.y, y: d.x };
  const back = { x: tip.x - d.x * HEAD, y: tip.y - d.y * HEAD };
  const f = (v: number) => v.toFixed(2);
  return (
    `M${f(back.x + n.x * 4)} ${f(back.y + n.y * 4)}` +
    `L${f(tip.x)} ${f(tip.y)}` +
    `L${f(back.x - n.x * 4)} ${f(back.y - n.y * 4)}`
  );
}

function straightEdge(from: State, to: State) {
  const a = NODES[from];
  const b = NODES[to];
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const d = { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
  const start = {
    x: a.x + d.x * (radius(from) + GAP),
    y: a.y + d.y * (radius(from) + GAP),
  };
  const end = { x: b.x - d.x * (radius(to) + GAP), y: b.y - d.y * (radius(to) + GAP) };
  return {
    line: `M${start.x.toFixed(2)} ${start.y.toFixed(2)}L${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    head: arrowHead(end, d),
  };
}

// The client's cancel edge leaves pending upwards and runs along the top, so
// it crosses nothing.
const CLIENT_END: Point = { x: NODES.cancelled.x - RING_R - GAP, y: NODES.cancelled.y };
const CLIENT_PATH =
  `M${NODES.pending.x} ${NODES.pending.y - NODE_R - GAP}` +
  `C${NODES.pending.x} 55 ${NODES.pending.x + 20} 30 ${NODES.pending.x + 70} 30` +
  `L${CLIENT_END.x} ${CLIENT_END.y}`;

const LABEL: Record<State, { x: number; y: number; anchor: "start" | "middle" }> = {
  pending: { x: 70, y: 140, anchor: "middle" },
  approved: { x: 290, y: 140, anchor: "middle" },
  fulfilled: { x: 510, y: 144, anchor: "middle" },
  rejected: { x: 307, y: 205, anchor: "start" },
  cancelled: { x: 510, y: 64, anchor: "middle" },
};

export function StateMachine() {
  return (
    <figure className="m-0">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 580 230"
          className="h-auto w-full min-w-[28rem]"
          role="img"
          aria-label="Order lifecycle. Staff move a pending order to approved or rejected, and an approved order to fulfilled or cancelled. A client can cancel an order while it is pending. Fulfilled, rejected and cancelled are terminal states."
        >
          <g fill="none" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round">
            {STRAIGHT.map(([from, to]) => {
              const edge = straightEdge(from, to);
              return (
                <g key={`${from}-${to}`} style={{ stroke: "var(--faint)" }}>
                  <path d={edge.line} />
                  <path d={edge.head} />
                </g>
              );
            })}
            <g style={{ stroke: "var(--faint)" }}>
              <path d={CLIENT_PATH} strokeDasharray="4 4" />
              <path d={arrowHead(CLIENT_END, { x: 1, y: 0 })} />
            </g>
          </g>

          <text
            x={300}
            y={20}
            textAnchor="middle"
            style={{ fill: "var(--faint)", fontSize: 12 }}
          >
            client cancels while pending
          </text>

          {(Object.keys(NODES) as State[]).map((state) => {
            const node = NODES[state];
            const label = LABEL[state];
            return (
              <g key={state}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_R}
                  strokeWidth={1.5}
                  style={{ fill: "var(--bg)", stroke: "var(--fg)" }}
                />
                {node.terminal ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={RING_R}
                    fill="none"
                    strokeWidth={1}
                    style={{ stroke: "var(--fg)" }}
                  />
                ) : null}
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor={label.anchor}
                  dominantBaseline="middle"
                  style={{ fill: "var(--fg)", fontSize: 14 }}
                >
                  {state}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-faint">
        Every change runs under a row lock and is written to the order&apos;s timeline; a
        rejection needs a reason. Double ring: terminal state.
      </figcaption>
    </figure>
  );
}
