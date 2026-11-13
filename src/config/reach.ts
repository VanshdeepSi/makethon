// How to reach Thapar Institute of Engineering and Technology, Patiala.
// Fares and times are approximate and change with season and time of day;
// recheck them before each edition.

export const campus = {
  name: "Thapar Institute of Engineering and Technology",
  address: "Bhadson Road, Prem Nagar, Patiala, Punjab 147004",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Thapar+Institute+of+Engineering+and+Technology+Patiala",
  /** Distances from the campus gate to the local arrival points. */
  stops: [
    { name: "Patiala Junction (railway)", km: 5.7, last: "Auto or rickshaw, ₹50–100" },
    { name: "Patiala Bus Stand", km: 11, last: "Shared auto ₹50, or ₹200 alone" },
  ],
} as const;

export type Mode = "train" | "bus" | "cab" | "air";

export type Option = {
  mode: Mode;
  time: string;
  cost: string;
  steps: string[];
  tip?: string;
  /** The option most people should take from this origin. */
  best?: boolean;
};

export type Origin = {
  id: string;
  name: string;
  /** Road distance to Patiala. */
  km: number;
  /** Position on the 1000×560 schematic map (not to scale). */
  x: number;
  y: number;
  /** Leave off the map when it shares a city with another origin. */
  hideOnMap?: boolean;
  options: Option[];
};

export const origins: Origin[] = [
  {
    id: "delhi",
    name: "New Delhi",
    km: 250,
    x: 690,
    y: 500,
    options: [
      {
        mode: "train",
        time: "3–5.5 h + local travel",
        cost: "Varies by class",
        best: true,
        steps: [
          "Choose a direct train to Patiala (PTA) below. Check whether it leaves New Delhi (NDLS) or Old Delhi (DLI).",
          "From Patiala Junction, take an auto or rickshaw (₹50–100), 5.7 km.",
        ],
      },
      {
        mode: "bus",
        time: "About 6 h",
        cost: "Check operator fare",
        steps: [
          "PRTC lists direct buses from ISBT Kashmere Gate. Check departures for your date below.",
          "Get down at Patiala Bus Stand, 11 km from campus.",
          "Take a shared auto (₹50) or one alone (₹200).",
        ],
      },
      {
        mode: "cab",
        time: "4.5–5 h",
        cost: "₹3,000–4,000",
        steps: ["Book a cab straight to campus. The drive goes via NH44 and NH7."],
      },
    ],
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    km: 70,
    x: 520,
    y: 70,
    options: [
      {
        mode: "bus",
        time: "About 2 h",
        cost: "Check operator fare",
        best: true,
        steps: [
          "Check Patiala departures at ISBT Sector 43 and confirm the bus type and boarding bay.",
          "Get down at Patiala Bus Stand, 11 km from campus.",
          "Take a shared auto (₹50) or one alone (₹200).",
        ],
      },
      {
        mode: "train",
        time: "Connection required",
        cost: "Varies by class",
        steps: [
          "No direct Chandigarh–Patiala train was listed when checked. Travel to Ambala Cantt (UMB) first, then take a train to Patiala.",
          "Take an auto or rickshaw (₹50–100), 5.7 km.",
        ],
      },
      {
        mode: "cab",
        time: "About 1.5 h",
        cost: "₹1,000–1,400",
        steps: ["Book a cab straight to campus."],
      },
    ],
  },
  {
    id: "airport",
    name: "Chandigarh Airport",
    km: 70,
    // Shares Chandigarh's pin on the map; listed separately in the planner.
    x: 0,
    y: 0,
    hideOnMap: true,
    options: [
      {
        mode: "cab",
        time: "About 1.5 h",
        cost: "Prepaid taxi or cab",
        best: true,
        steps: ["Take a prepaid taxi or a booked cab from the airport straight to campus."],
      },
      {
        mode: "bus",
        time: "About 2.5 h",
        cost: "Bus fare + airport transfer",
        steps: [
          "Get to ISBT Sector 43 in Chandigarh.",
          "Take a bus to Patiala Bus Stand, then a shared auto (₹50) to campus.",
        ],
      },
    ],
  },
  {
    id: "ambala",
    name: "Ambala",
    km: 70,
    x: 660,
    y: 260,
    options: [
      {
        mode: "train",
        time: "40–85 min + local travel",
        cost: "Varies by class",
        best: true,
        steps: [
          "Board at Ambala Cantt (UMB); the listed times are not for Ambala City (UBC).",
          "Get off at Patiala (PTA), then take an auto or rickshaw to campus.",
        ],
      },
      {
        mode: "bus",
        time: "About 2 h",
        cost: "Confirm locally",
        steps: [
          "Confirm Patiala departures, the operator and the boarding point at the bus stand before travelling.",
          "Get down at Patiala Bus Stand, then a shared auto (₹50) to campus.",
        ],
        tip: "Ambala has the best train connectivity in the region. If there is no train straight to Patiala, aim for Ambala.",
      },
      {
        mode: "cab",
        time: "About 1.5 h",
        cost: "₹1,100–1,500",
        steps: ["Book a cab from Ambala straight to campus."],
      },
    ],
  },
  {
    id: "rajpura",
    name: "Rajpura",
    km: 30,
    x: 430,
    y: 390,
    options: [
      {
        mode: "train",
        time: "20–50 min + local travel",
        cost: "Varies by class",
        best: true,
        steps: [
          "Board a Patiala-bound train at Rajpura Junction (RPJ).",
          "Get off at Patiala (PTA), then take an auto or rickshaw to campus.",
        ],
      },
      {
        mode: "cab",
        time: "About 45 min",
        cost: "₹700–1,000",
        steps: [
          "Rajpura Junction is close to Patiala. A cab is an alternative if train times do not suit.",
          "Book a cab from Rajpura straight to campus.",
        ],
      },
    ],
  },
];

export const patialaPin = { x: 280, y: 300 } as const;
