// The sample day behind the "scan once" demo. Everything on both phones is worked out
// from the time, the radius around school and which apps are blocked.
type Point = [number, number];
export type Tier = 'ok' | 'inf' | 'urg';
export type Event = { t: number; tier: Tier; tag: string; text: string };
export type Blocked = Record<string, number>; // app name -> minute it was blocked

export const START = 420, END = 1290, METRES = 5; // METRES: one map unit
export const HOME: Point = [55, 208], SCHOOL: Point = [195, 78], PARK: Point = [205, 214];
// [minute, position]: straight lines between the stops
export const route: [number, Point][] = [[420, HOME], [465, HOME], [478, [112, 128]], [492, SCHOOL], [870, SCHOOL], [885, [182, 150]], [896, PARK], [940, PARK], [955, [120, 176]], [968, HOME], [1290, HOME]];
export const apps = [
  { name: 'YouTube', limit: 30, use: [1005, 1035] },
  { name: 'Roblox', limit: 45, use: [1080, 1120] },
  { name: 'ChatGPT', limit: 30, use: [980, 1000] },
  { name: 'Other apps', limit: 0, use: [430, 440] },
];

export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`);
export const at = (t: number): Point => {
  const i = Math.max(1, route.findIndex(([m]) => m >= t));
  const [a, p] = route[i - 1], [b, q] = route[i];
  const k = (t - a) / (b - a);
  return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
};
const near = (t: number, [x, y]: Point, r: number) => { const p = at(t); return Math.hypot(p[0] - x, p[1] - y) * METRES <= r; };
const usedBy = (a: (typeof apps)[number], t: number, blocked: Blocked) => Math.max(0, Math.min(t, a.use[1], blocked[a.name] ?? 9999) - a.use[0]);
const mode = (t: number) => (t >= 1260 ? 'Bedtime' : t >= 480 && t < 870 ? 'School time' : t >= 1035 && t < 1080 ? 'Homework time' : 'Free time');

/** Every message of the day, newest first. Arrive and leave times follow the chosen radius. */
export function events(radius: number, blocked: Blocked): Event[] {
  const out: Event[] = [];
  if (!(blocked.YouTube < 1035)) out.push({ t: 1035, tier: 'inf', tag: 'Limit', text: 'YouTube’s 30 minutes are used' });
  if (!(blocked.Roblox < 1105)) out.push({ t: 1105, tier: 'urg', tag: 'Urgent', text: 'Stranger in Roblox asked to move to another app' });
  out.push({ t: 1260, tier: 'inf', tag: 'Bedtime', text: 'Apps paused until 07:00' });
  for (const [name, spot, r] of [['home', HOME, 150], ['school', SCHOOL, radius]] as const) {
    for (let t = START + 1; t <= END; t++) {
      const now = near(t, spot, r);
      if (now !== near(t - 1, spot, r)) out.push({ t, tier: 'ok', tag: 'Place', text: `${now ? 'Arrived at' : 'Left'} ${name}` });
    }
  }
  return out.sort((a, b) => b.t - a.t);
}

export function moment(t: number, radius: number, blocked: Blocked, all: Event[]) {
  const past = all.filter((e) => e.t <= t);
  const current = apps.find((a) => t >= a.use[0] && t < a.use[1] && !(blocked[a.name] <= t));
  const usage = apps.map((a) => {
    const n = usedBy(a, t, blocked), off = blocked[a.name] != null;
    const end = Math.min(a.use[1], t, blocked[a.name] ?? 9999);
    return {
      ...a, n, off,
      amount: off ? `${n} min · blocked` : a.limit ? `${n} of ${a.limit} min` : `${n} min`,
      when: n ? `${hhmm(a.use[0])} to ${end < t || end === a.use[1] ? hhmm(end) : 'now'}` : 'Not used yet today',
    };
  });
  const total = usage.reduce((n, a) => n + a.n, 0);
  const moved = past.find((e) => e.tag === 'Place');
  return {
    past, usage, total, pos: at(t), mode: mode(t), left: Math.max(0, 120 - total),
    alerts: past.filter((e) => e.tag !== 'Place'),
    battery: Math.round(96 - (t - START) / 15),
    place: near(t, SCHOOL, radius) ? 'At school' : near(t, HOME, 150) ? 'At home' : t >= 896 && t <= 940 ? 'At the park' : 'On the way',
    since: moved ? `${moved.text} at ${hhmm(moved.t)}` : 'Updated just now',
    now: t >= 1260 ? 'Apps are asleep until 07:00' : current ? `Using ${current.name}` : 'Not using any apps',
  };
}
