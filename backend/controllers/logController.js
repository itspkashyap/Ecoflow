const DailyLog = require('../models/DailyLog');
const { calculate } = require('../services/carbonEngine');
const F = require('../services/emissionFactors');

const isNonNegNumber = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const today = () => new Date().toISOString().slice(0, 10);

function validate(body) {
  const errors = {};
  const { travel, electricity, food, waste, date } = body;

  if (date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Date must look like 2026-09-17';
  }

  if (!travel) errors.travel = 'Travel is required';
  else {
    if (!(travel.mode in F.travel)) errors['travel.mode'] = 'Unknown travel mode';
    if (!isNonNegNumber(travel.distanceKm)) errors['travel.distanceKm'] = 'Distance must be 0 or more';
  }

  if (!electricity) errors.electricity = 'Electricity is required';
  else if (!isNonNegNumber(electricity.energyKwh)) {
    errors['electricity.energyKwh'] = 'Energy must be 0 or more';
  }

  if (!food) errors.food = 'Food is required';
  else if (!(food.dietType in F.diet)) errors['food.dietType'] = 'Unknown diet type';

  if (!waste) errors.waste = 'Waste is required';
  else {
    if (!isNonNegNumber(waste.quantityKg)) errors['waste.quantityKg'] = 'Quantity must be 0 or more';
    if (!(waste.disposalMethod in F.waste)) errors['waste.disposalMethod'] = 'Unknown disposal method';
  }

  return errors;
}

exports.createLog = async (req, res) => {
  try {
    const errors = validate(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const { travel, electricity, food, waste } = req.body;
    const date = req.body.date || today();

    const existing = await DailyLog.findOne({ userId: req.userId, date });
    if (existing) {
      return res.status(409).json({ message: 'You already logged this date' });
    }

    const result = calculate({ travel, electricity, food, waste });

    await DailyLog.create({
      userId: req.userId,
      date,
      travelMode: travel.mode,
      travelDistance: travel.distanceKm,
      travelCO2: result.travelCO2,
      electricityKwh: electricity.energyKwh,
      electricityCO2: result.electricityCO2,
      dietType: food.dietType,
      foodCO2: result.foodCO2,
      wasteKg: waste.quantityKg,
      disposalMethod: waste.disposalMethod,
      wasteCO2: result.wasteCO2,
      totalCO2: result.totalCO2,
    });

    const parts = {
      travel: result.travelCO2,
      electricity: result.electricityCO2,
      food: result.foodCO2,
      waste: result.wasteCO2,
    };
    const largestCategory = Object.keys(parts).reduce((a, b) => (parts[a] >= parts[b] ? a : b));

    res.status(201).json({ date, ...result, largestCategory });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'You already logged this date' });
    }
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
};

exports.getLogs = async (req, res) => {
  try {
    const filter = { userId: req.userId };
    if (req.query.from || req.query.to) {
      filter.date = {};
      if (req.query.from) filter.date.$gte = req.query.from;
      if (req.query.to) filter.date.$lte = req.query.to;
    }
    const logs = await DailyLog.find(filter).sort({ date: -1 }).limit(60);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', detail: err.message });
  }
};
