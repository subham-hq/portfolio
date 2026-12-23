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
 *
 * The same graph has two layouts, because a drawing that fills the desktop
 * column is either cropped or unreadable on a phone.
 */

type State = "pending" | "approved" | "fulfilled" | "rejected" | "cancelled";
type Point = { x: number; y: number };

interface Layout {
  width: number;
  height: number;
  nodes: Record<State, Point>;
  labels: Record<State, Point & { anchor: "start" | "middle" }>;
  /** How far the client's edge runs to turn from upwards to level. */
  bend: number;
}

const WIDE: Layout = {
  width: 580,
  height: 230,
  nodes: {
    pending: { x: 70, y: 110 },
    approved: { x: 290, y: 110 },
    fulfilled: { x: 510, y: 110 },
    rejected: { x: 290, y: 200 },
    cancelled: { x: 510, y: 30 },
  },
  labels: {
    pending: { x: 70, y: 144, anchor: "middle" },
    approved: { x: 290, y: 144, anchor: "middle" },
    fulfilled: { x: 510, y: 144, anchor: "middle" },
    rejected: { x: 307, y: 205, anchor: "start" },
    cancelled: { x: 510, y: 64, anchor: "middle" },
  },
  bend: 70,
};

const NARROW: Layout = {
  width: 350,
  height: 222,
  nodes: {
    pending: { x: 36, y: 118 },
    approved: { x: 172, y: 118 },
    fulfilled: { x: 306, y: 118 },
    rejected: { x: 172, y: 200 },
    cancelled: { x: 306, y: 46 },
  },
  labels: {
    pending: { x: 36, y: 151, anchor: "middle" },
    approved: { x: 172, y: 151, anchor: "middle" },
    fulfilled: { x: 306, y: 151, anchor: "middle" },
    rejected: { x: 190, y: 205, anchor: "start" },
    cancelled: { x: 306, y: 20, anchor: "middle" },
  },
  bend: 60,
};

const STATES = Object.keys(WIDE.nodes) as State[];

const STAFF_EDGES: [State, State][] = [
  ["pending", "approved"],
  ["approved", "fulfilled"],
  ["pending", "rejected"],
  ["approved", "cancelled"],
];

/** Final states carry a second ring, the usual state-diagram convention. */
const FINAL: ReadonlySet<State> = new Set(["fulfilled", "rejected", "cancelled"]);

const NODE_R = 7;
const RING_R = 11;
const GAP = 5;
const HEAD = 7;

/** Distance from a state's centre to where its edges start and end. */
const clearance = (state: State) => (FINAL.has(state) ? RING_R : NODE_R) + GAP;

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

function staffEdge({ nodes }: Layout, from: State, to: State) {
  const a = nodes[from];
  const b = nodes[to];
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const d = { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
  const start = { x: a.x + d.x * clearance(from), y: a.y + d.y * clearance(from) };
  const end = { x: b.x - d.x * clearance(to), y: b.y - d.y * clearance(to) };
  return {
    line: `M${start.x.toFixed(2)} ${start.y.toFixed(2)}L${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    head: arrowHead(end, d),
  };
}

/** The client's edge leaves pending upwards and runs along the top, so it
 *  crosses nothing. */
function clientEdge({ nodes, bend }: Layout) {
  const { x, y } = nodes.pending;
  const top = nodes.cancelled.y;
  const end = { x: nodes.cancelled.x - clearance("cancelled"), y: top };
  return {
    line:
      `M${x} ${y - clearance("pending")}` +
      `C${x} ${top + 25} ${x + 20} ${top} ${x + bend} ${top}` +
      `L${end.x} ${top}`,
    head: arrowHead(end, { x: 1, y: 0 }),
    label: { x: nodes.approved.x, y: top - 10 },
  };
}

function Diagram({ layout, className }: { layout: Layout; className: string }) {
  const client = clientEdge(layout);

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      className={className}
      role="img"
      aria-label="Order lifecycle. Staff move a pending order to approved or rejected, and an approved order to fulfilled or cancelled. A client can cancel an order while it is pending. Fulfilled, rejected and cancelled are final states."
    >
      <g
        fill="none"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ stroke: "var(--faint)" }}
      >
        {STAFF_EDGES.map(([from, to]) => {
          const edge = staffEdge(layout, from, to);
          return (
            <g key={`${from}-${to}`}>
              <path d={edge.line} />
              <path d={edge.head} />
            </g>
          );
        })}
        <path d={client.line} strokeDasharray="4 4" />
        <path d={client.head} />
      </g>

      <text
        x={client.label.x}
        y={client.label.y}
        textAnchor="middle"
        style={{ fill: "var(--faint)", fontSize: 12 }}
      >
        client cancels while pending
      </text>

      {STATES.map((state) => {
        const node = layout.nodes[state];
        const label = layout.labels[state];
        return (
          <g key={state}>
            <circle
              cx={node.x}
              cy={node.y}
              r={NODE_R}
              strokeWidth={1.5}
              style={{ fill: "var(--bg)", stroke: "var(--fg)" }}
            />
            {FINAL.has(state) ? (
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
  );
}

export function StateMachine() {
  return (
    <figure className="m-0">
      <Diagram layout={WIDE} className="hidden h-auto w-full sm:block" />
      <Diagram layout={NARROW} className="h-auto w-full max-w-[26rem] sm:hidden" />
      <figcaption className="mt-3 text-sm leading-relaxed text-faint">
        Staff approve, reject, fulfil or cancel; a client can only cancel, and only while
        the order is pending. A double ring marks a final state.
      </figcaption>
    </figure>
  );
}
