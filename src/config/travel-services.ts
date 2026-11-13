// Timetables checked against ixigo route listings and individual train schedules.
// Bus routes checked against PRTC's official route directory and booking pages.
// Update the checked date only after rechecking the sources; these are not live feeds.
export const travelChecked = { date: "2026-11-14", label: "14 November 2026" };

export type TrainService = {
  number: string;
  name: string;
  from: string;
  departure: string;
  arrival: string;
  duration: string;
  days: string;
};

const trains = {
  "11057": { name: "CSMT–Amritsar Express", arrival: "09:10", days: "Daily" },
  "14507": { name: "Delhi–Fazilka Express", arrival: "17:51", days: "Daily" },
  "14525": { name: "Ambala–Shri Ganganagar Express", arrival: "05:58", days: "Daily" },
  "14887": { name: "Rishikesh–Barmer Express", arrival: "01:40", days: "Daily" },
  "14816": { name: "Rishikesh–Shri Ganganagar Express", arrival: "19:23", days: "Daily" },
  // Leaves its originating station on Friday; boards Delhi/Ambala on Saturday.
  "12751": { name: "Jammu Tawi Humsafar", arrival: "14:18", days: "Saturday" },
  "26461": { name: "Delhi–Firozpur Vande Bharat", arrival: "19:11", days: "Every day except Wednesday" },
} as const;

function leg(number: keyof typeof trains, from: string, departure: string, duration: string): TrainService {
  return { number, ...trains[number], from, departure, duration };
}

export type TrainGuide = {
  services: TrainService[];
  source: string;
  note: string;
};

export const trainGuides: Record<string, TrainGuide> = {
  delhi: {
    services: [
      leg("11057", "New Delhi (NDLS)", "03:45", "5 h 25 min"),
      leg("12751", "New Delhi (NDLS)", "10:25", "3 h 53 min"),
      leg("14507", "Old Delhi (DLI)", "12:50", "5 h 1 min"),
      leg("26461", "Old Delhi (DLI)", "16:00", "3 h 11 min"),
    ],
    source: "https://www.ixigo.com/by-train-rail/new-delhi-to-patiala-by-train",
    note: "Check your boarding station: New Delhi (NDLS) and Old Delhi (DLI) are different stations.",
  },
  chandigarh: {
    services: [],
    source: "https://www.ixigo.com/by-train-rail/chandigarh-to-patiala-by-train",
    note: "No direct Chandigarh (CDG)–Patiala (PTA) train was listed when checked. The bus is simpler; for a rail connection, get to Ambala Cantt and check the Ambala trains below. Allow time for the transfer.",
  },
  ambala: {
    services: [
      leg("14887", "Ambala Cantt (UMB)", "00:48", "52 min"),
      leg("14525", "Ambala Cantt (UMB)", "05:05", "53 min"),
      leg("11057", "Ambala Cantt (UMB)", "07:58", "1 h 12 min"),
      leg("12751", "Ambala Cantt (UMB)", "13:25", "53 min"),
      leg("14507", "Ambala Cantt (UMB)", "16:48", "1 h 3 min"),
      leg("14816", "Ambala Cantt (UMB)", "18:02", "1 h 21 min"),
      leg("26461", "Ambala Cantt (UMB)", "18:32", "39 min"),
    ],
    source: "https://www.ixigo.com/by-train-rail/ambala-to-patiala-by-train",
    note: "These departures are from Ambala Cantt (UMB), not Ambala City (UBC).",
  },
  rajpura: {
    services: [
      leg("14887", "Rajpura Junction (RPJ)", "01:20", "20 min"),
      leg("14525", "Rajpura Junction (RPJ)", "05:36", "22 min"),
      leg("11057", "Rajpura Junction (RPJ)", "08:40", "30 min"),
      leg("14507", "Rajpura Junction (RPJ)", "17:23", "28 min"),
      leg("14816", "Rajpura Junction (RPJ)", "18:35", "48 min"),
    ],
    source: "https://www.ixigo.com/by-train-rail/rajpura-to-patiala-by-train",
    note: "A short rail journey to Patiala, followed by an auto or rickshaw to campus.",
  },
};

export type BusService = {
  operator: string;
  route: string;
  boarding: string;
  arrival: string;
  details: string;
  href: string;
};

const chandigarhBus: BusService = {
  operator: "PRTC / PEPSU Road Transport Corporation",
  route: "Chandigarh → Patiala",
  boarding: "Chandigarh ISBT Sector 43 — confirm the stand and bay locally",
  arrival: "Patiala Bus Stand — confirm the drop point when booking",
  details: "Listed in PRTC’s official route directory. Online departures may not be available for every date; check the booking page or enquire at the bus stand for local services.",
  href: "https://www.pepsuonline.com/chandigarh-patiala-627-913-route",
};

export const busGuides: Record<string, { services: BusService[]; note: string; source: string }> = {
  delhi: {
    services: [{
      operator: "PRTC / PEPSU Road Transport Corporation",
      route: "Delhi → Patiala",
      boarding: "ISBT Kashmere Gate, counter 22 (as listed by PRTC)",
      arrival: "Patiala Bus Stand",
      details: "PRTC lists a journey of about 5 hours. Choose a date to see the available bus type, departure time and fare. Confirm the boarding counter on your ticket.",
      href: "https://www.pepsuonline.com/delhi-patiala-300-913-route",
    }],
    note: "Bus timings and fares depend on the service and date. The booking page shows the available departures.",
    source: "https://www.pepsuonline.com/delhi-patiala-300-913-route",
  },
  chandigarh: {
    services: [chandigarhBus],
    note: "No fixed departure timetable was available to verify. Reconfirm locally before setting out.",
    source: "https://www.pepsuonline.com/route",
  },
  airport: {
    services: [chandigarhBus],
    note: "This bus leaves Chandigarh city, not the airport. First arrange a transfer to ISBT Sector 43; allow extra time for that journey.",
    source: "https://www.pepsuonline.com/route",
  },
  ambala: {
    services: [],
    note: "We could not verify an operator-specific Ambala–Patiala bus timetable. Confirm the operator, departure and boarding point at the bus stand. For published service times, use the Train option.",
    source: "https://www.pepsuonline.com/",
  },
};
