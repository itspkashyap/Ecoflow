const F = require('./emissionFactors');

const round2 = (n) => Math.round(n * 100) / 100;

function calculate({ travel, electricity, food, waste }) {
  const travelFactor = F.travel[travel.mode];
  const dietFactor = F.diet[food.dietType];
  const wasteFactor = F.waste[waste.disposalMethod];

  if (travelFactor === undefined) throw new Error('Unknown travel mode');
  if (dietFactor === undefined) throw new Error('Unknown diet type');
  if (wasteFactor === undefined) throw new Error('Unknown disposal method');

  const travelCO2 = round2(travel.distanceKm * travelFactor);
  const electricityCO2 = round2(electricity.energyKwh * F.electricity);
  const foodCO2 = round2(dietFactor);
  const wasteCO2 = round2(waste.quantityKg * wasteFactor);
  const totalCO2 = round2(travelCO2 + electricityCO2 + foodCO2 + wasteCO2);

  return { travelCO2, electricityCO2, foodCO2, wasteCO2, totalCO2 };
}

module.exports = { calculate };
