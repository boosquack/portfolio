/** Sample rows for the Playground delivery table. Every name and number here is made up. */
export const STATUSES = ["On track", "At risk", "Delayed", "Shipped"] as const;
export const PRIORITIES = ["Critical", "High", "Medium", "Low"] as const;

export type Row = {
  id: string;
  name: string;
  owner: string;
  status: (typeof STATUSES)[number];
  progress: number;
  due: string;
  priority: (typeof PRIORITIES)[number];
  trend: number;
};

export const OWNERS = ["Rina Reyes", "Ben Cruz", "Carla Diaz", "Dino Santos", "Ella Ramos", "Marco Lim"];
const MONTHS = ["Sep", "Oct", "Nov", "Dec"];
const MIX = {
  status: ["Shipped", "On track", "On track", "Shipped", "On track", "At risk", "Shipped", "On track", "Delayed"],
  priority: ["Medium", "Medium", "High", "Medium", "Low", "Medium", "Critical", "High", "Low", "Medium"],
} as const;

/** Repeatable "random" numbers, so the server and the browser draw the same table. */
const pick = (seed: number, max: number) => ((seed * 9301 + 49297) % 233280) % max;

function rows(prefix: string, names: string[], offset: number): Row[] {
  return names.map((name, i) => {
    const s = offset + i * 7;
    const status = MIX.status[pick(s, MIX.status.length)];
    return {
      id: `${prefix}${i}`,
      name,
      owner: OWNERS[pick(s + 1, OWNERS.length)],
      status,
      progress: status === "Shipped" ? 100 : 4 + pick(s + 2, 90),
      due: `${MONTHS[pick(s + 3, 4)]} ${1 + pick(s + 4, 28)}`,
      priority: MIX.priority[pick(s + 5, MIX.priority.length)],
      trend: (pick(s + 6, 300) - 120) / 10,
    };
  });
}

const PROJECTS = [
  "Harbor Booking Site", "Tide Dashboard", "Coral Design System", "Palm Mobile App", "Reef Analytics", "Lagoon API Gateway",
  "Mango Build Pipeline", "Kite Onboarding", "Banca Billing", "Sari Reports", "Buko Notifications", "Perlas Help Center",
];
const TOPICS = [
  "Sign-in flow", "Onboarding", "Search ranking", "Payment retries", "Push alerts", "Dashboard widgets", "Rate limits",
  "Empty states", "Offline sync", "Exports", "Invite links", "Audit trail", "Image uploads", "Dark mode",
];

export const TABS = [
  { label: "Projects", noun: "Project", rows: rows("p", PROJECTS, 3) },
  { label: "Sprints", noun: "Sprint", rows: rows("s", Array.from({ length: 18 }, (_, i) => `Sprint ${21 + i} · ${TOPICS[i % TOPICS.length]}`), 41) },
  { label: "Tasks", noun: "Task", rows: rows("t", ["Fix", "Ship", "Test", "Document", "Review"].flatMap((verb) => TOPICS.map((t) => `${verb} ${t.toLowerCase()}`)), 97) },
];
