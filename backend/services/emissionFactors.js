module.exports = {
  // kg CO2e per km
  travel: {
    petrol_car: 0.192,
    motorcycle: 0.103,
    public_transport: 0.041,
    zero_emission: 0,
  },
  // kg CO2e per kWh
  electricity: 0.475,
  // kg CO2e per day
  diet: {
    high_meat: 7.2,
    medium_meat: 5.6,
    vegetarian: 3.8,
    vegan: 2.9,
  },
  // kg CO2e per kg of waste
  waste: {
    landfill: 0.45,
    recycled: 0.05,
  },
};
