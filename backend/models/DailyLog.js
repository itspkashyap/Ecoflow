const mongoose = require('mongoose');

const dailyLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    travelMode: String,
    travelDistance: Number,
    travelCO2: Number,
    electricityKwh: Number,
    electricityCO2: Number,
    dietType: String,
    foodCO2: Number,
    wasteKg: Number,
    disposalMethod: String,
    wasteCO2: Number,
    totalCO2: Number,
  },
  { timestamps: true }
);

dailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('DailyLog', dailyLogSchema);
