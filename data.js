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