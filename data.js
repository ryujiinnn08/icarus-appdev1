// ===== Proposal 1: BuhaySibuyas =====
function runBuhaySibuyas() {
  // BuhaySibuyas: sample delivery trip data (made-up values for practice)
  const trips = [
    { id: "TRIP-001", route: "Bongabon to Divisoria", driver: "Driver A", sacks: 120, maxTempC: 31, maxHumidity: 68, impacts: 1, riskSpot: "Cabanatuan" },
    { id: "TRIP-002", route: "San Jose to Balintawak", driver: "Driver B", sacks: 150, maxTempC: 37, maxHumidity: 82, impacts: 0, riskSpot: "Tarlac City" },
    { id: "TRIP-003", route: "Bongabon to Pasig", driver: "Driver C", sacks: 100, maxTempC: 33, maxHumidity: 72, impacts: 6, riskSpot: "Gapan" },
    { id: "TRIP-004", route: "Talavera to Divisoria", driver: "Driver A", sacks: 130, maxTempC: 30, maxHumidity: 65, impacts: 0, riskSpot: null },
    { id: "TRIP-005", route: "San Jose to Divisoria", driver: "Driver B", sacks: 160, maxTempC: 39, maxHumidity: 85, impacts: 4, riskSpot: "San Miguel" },
    { id: "TRIP-006", route: "Bongabon to Balintawak", driver: "Driver C", sacks: 90, maxTempC: 32, maxHumidity: 70, impacts: 2, riskSpot: null },
  ];

  // Sample limits only. Replace with values from your research.
  const LIMITS = { tempC: 35, humidity: 75, impacts: 3 };

  const getAlerts = (trip) => {
    const alerts = [];
    if (trip.maxTempC > LIMITS.tempC) alerts.push("Too hot");
    if (trip.maxHumidity > LIMITS.humidity) alerts.push("Poor ventilation");
    if (trip.impacts > LIMITS.impacts) alerts.push("Rough handling");
    return alerts;
  };

  // Q1 (filter): Which trips went beyond the safe limits?
  const riskyTrips = trips.filter((trip) => getAlerts(trip).length > 0);

  // Q2 (map): What went wrong on each risky trip, and where?
  const alertReport = riskyTrips.map(
    (trip) => `${trip.id} (${trip.route}): ${getAlerts(trip).join(", ")} near ${trip.riskSpot}`
  );

  // Q3 (reduce): How many sacks of onions were exposed to risk?
  const sacksAtRisk = riskyTrips.reduce((total, trip) => total + trip.sacks, 0);
  const totalSacks = trips.reduce((total, trip) => total + trip.sacks, 0);

  console.log("Q1. Which trips went beyond the safe limits?");
  console.log(riskyTrips.map((trip) => trip.id).join(", "));

  console.log("\nQ2. What went wrong on each risky trip, and where?");
  alertReport.forEach((line) => console.log(line));

  console.log("\nQ3. How many sacks were exposed to risk?");
  console.log(`${sacksAtRisk} of ${totalSacks} sacks`);
}

// ===== Proposal 2: HANDA =====
function runHanda() {
  // Sample "Ulan at Tubig" reports for HANDA (made-up data for practice)
  const reports = [
    { id: 1, farmer: "Mang Tonyo", purok: "Purok 1", type: "flooded field", verified: true,  pesoAtRisk: 12000 },
    { id: 2, farmer: "Aling Rosa", purok: "Purok 2", type: "dry creek",     verified: true,  pesoAtRisk: 8000 },
    { id: 3, farmer: "Mang Ben",   purok: "Purok 3", type: "heavy rain",    verified: false, pesoAtRisk: 0 },
    { id: 4, farmer: "Aling Nena", purok: "Purok 2", type: "dry creek",     verified: false, pesoAtRisk: 5000 },
    { id: 5, farmer: "Mang Carlo", purok: "Purok 4", type: "flooded field", verified: true,  pesoAtRisk: 20000 },
    { id: 6, farmer: "Aling Joy",  purok: "Purok 5", type: "dry creek",     verified: true,  pesoAtRisk: 15000 },
    { id: 7, farmer: "Mang Elmo",  purok: "Purok 3", type: "flooded field", verified: false, pesoAtRisk: 9000 },
  ];

  // Q1 (filter): Which reports still need a Bantay Ulan volunteer to verify them?
  const needsVerifying = reports.filter((r) => !r.verified);
  console.log("Q1 Unverified report IDs:", needsVerifying.map((r) => r.id));

  // Q2 (filter + map): Which puroks have a verified dry creek, so they get a Water Pact alert?
  const dryPuroks = reports
    .filter((r) => r.verified && r.type === "dry creek")
    .map((r) => r.purok);
  console.log("Q2 Puroks with a verified dry creek:", dryPuroks);

  // Q3 (reduce): How many pesos are at risk from verified reports, per report type?
  const pesoByType = reports
    .filter((r) => r.verified)
    .reduce((totals, r) => {
      totals[r.type] = (totals[r.type] ?? 0) + r.pesoAtRisk;
      return totals;
    }, {});
  console.log("Q3 Verified pesos at risk by type:", pesoByType);
}

// ===== Proposal 3: Plant Care =====
function runPlantCare() {
  // Plant Care: sample plants for a watering reminder app (made-up data for practice)
  const plants = [
    { name: "Monstera", room: "Living Room", daysSinceWater: 5, every: 7 },
    { name: "Snake Plant", room: "Bedroom", daysSinceWater: 3, every: 14 },
    { name: "Fern", room: "Bathroom", daysSinceWater: 2, every: 3 },
    { name: "Cactus", room: "Office", daysSinceWater: 10, every: 21 },
    { name: "Pothos", room: "Living Room", daysSinceWater: 6, every: 7 },
    { name: "Peace Lily", room: "Bedroom", daysSinceWater: 4, every: 5 },
  ];

  // Q1 (map): When does each plant need water?
  const schedule = plants.map((p) => `${p.name}: water in ${p.every - p.daysSinceWater} days`);
  console.log("Q1 When does each plant need water?");
  schedule.forEach((line) => console.log(line));

  // Q2 (filter + map): Which plants need water today or tomorrow?
  const needsWaterSoon = plants
    .filter((p) => p.every - p.daysSinceWater <= 1)
    .map((p) => p.name);
  console.log("Q2 Plants that need water today or tomorrow:", needsWaterSoon);

  // Q3 (reduce): How many plants are in each room?
  const plantsPerRoom = plants.reduce((counts, p) => {
    counts[p.room] = (counts[p.room] ?? 0) + 1;
    return counts;
  }, {});
  console.log("Q3 Plants per room:", plantsPerRoom);
}

// ===== Menu =====
const readline = require("readline");

const proposals = [
  { name: "BuhaySibuyas", run: runBuhaySibuyas },
  { name: "HANDA", run: runHanda },
  { name: "Plant Care", run: runPlantCare },
];

function runProposal(choice) {
  const proposal = proposals[Number(choice) - 1];
  if (!proposal) {
    console.log(`Invalid choice. Enter a number from 1 to ${proposals.length}.`);
    return;
  }
  console.log(`\n=== ${proposal.name} ===`);
  try {
    proposal.run();
  } catch (error) {
    console.log(`Could not run ${proposal.name}: ${error.message}`);
  }
}

console.log("Choose a proposal to run:");
proposals.forEach((p, i) => console.log(`${i + 1}. ${p.name}`));

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter number: ", (answer) => {
  rl.close();
  runProposal(answer.trim());
});