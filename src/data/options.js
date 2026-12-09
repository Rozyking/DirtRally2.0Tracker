// Dropdown options used by the event and result forms

export const rankOptions = [
  { value: "Time-trials", label: "Time Trials" },
  { value: "Open", label: "Open" },
  { value: "Clubman", label: "Clubman" },
  { value: "Semi-Pro", label: "Semi-Pro" },
  { value: "Pro", label: "Pro" },
  { value: "Elite", label: "Elite" }
];

// Event types are split by tab: the Career tab only offers career types, Challenges only challenge types
export const careerEventTypes = ["Career Rally", "Career Rallycross"];

export const challengeEventTypes = [
  "Daily Challenge", "Weekly Challenge", "Monthly Challenge",
  "Daily AI Challenge", "Weekly AI Challenge", "Monthly AI Challenge"
];

export const eventTypes = [...careerEventTypes, ...challengeEventTypes];

export const conditionOptions = [
  { value: "Clear", label: "Clear/Sunny" },
  { value: "Cloudy", label: "Cloudy" },
  { value: "Drizzle", label: "Drizzle/Light rain" },
  { value: "Heavy", label: "Heavy rain" },
  { value: "Night", label: "Night" }
];