import { PrismaClient } from "@prisma/client";
const prismaClient = new PrismaClient();

async function run() {
  function generateSunrise() {
    const date = new Date();
    const minutes = Math.floor(Math.random() * 59);

    date.setHours(7);
    date.setMinutes(minutes > 1 ? minutes : 2);
    return date;
  }

  function generateSunset() {
    const date = new Date();
    const minutes = Math.floor(Math.random() * 59);

    date.setHours(19);
    date.setMinutes(minutes > 1 ? minutes : 2);
    return date;
  }

  const forecastDates = {
    tomorrow: new Date(),
    plusTwo: new Date(),
    plusThree: new Date(),
  };

  forecastDates.tomorrow.setDate(new Date().getDate() + 1);
  forecastDates.plusTwo.setDate(new Date().getDate() + 2);
  forecastDates.plusThree.setDate(new Date().getDate() + 3);

  const greatBritain = await prismaClient.country.create({
    data: {
      name: "GB",
    },
  });
  const london = await prismaClient.city.create({
    data: {
      name: "London",
      countryId: "GB",
      latitude: 51.50722,
      longitude: -0.1275,
    },
  });

  await prismaClient.currentWeather.create({
    data: {
      cityId: london.id,
      timestamp: new Date(),
      temperature: 10,
      humidity: 90,
      windSpeed: 2.8,
      windDirection: 220,
      pressure: 1001,
      weatherMain: "Rain",
      weatherDesc: "Low couds with a touch of rain late",
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: london.id,
      forecastDate: forecastDates.tomorrow,
      temperature: 12.1,
      humidity: 88,
      windSpeed: 2.1,
      windDirection: 102,
      pressure: 1328,
      weatherMain: "Rain",
      weatherDesc: "Cloudy with a couple of showers",
      rainVolume: 12,
      probability: 0.4,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: london.id,
      forecastDate: forecastDates.plusTwo,
      temperature: 14,
      humidity: 79,
      windSpeed: 1.1,
      windDirection: 150,
      pressure: 1002,
      weatherMain: "Sunny",
      weatherDesc: "Intervals of clouds and sunshine",
      rainVolume: 2,
      probability: 0.1,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: london.id,
      forecastDate: forecastDates.plusThree,
      temperature: 8,
      humidity: 92,
      windSpeed: 3.5,
      windDirection: 80,
      pressure: 1021,
      weatherMain: "Cloudy",
      weatherDesc: "Low clouds",
      rainVolume: 8,
      probability: 0.08,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  const japan = await prismaClient.country.create({
    data: {
      name: "JP",
    },
  });
  const tokyo = await prismaClient.city.create({
    data: {
      name: "Tokyo",
      countryId: "JP",
      latitude: 35.6895,
      longitude: 139.6917,
    },
  });

  await prismaClient.currentWeather.create({
    data: {
      cityId: tokyo.id,
      timestamp: new Date(),
      temperature: 18,
      humidity: 75,
      windSpeed: 1.5,
      windDirection: 90,
      pressure: 1012,
      weatherMain: "Clear",
      weatherDesc: "Clear sky with gentle breeze",
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: tokyo.id,
      forecastDate: forecastDates.tomorrow,
      temperature: 20,
      humidity: 70,
      windSpeed: 2.0,
      windDirection: 110,
      pressure: 1010,
      weatherMain: "Clear",
      weatherDesc: "Sunny day",
      rainVolume: 0,
      probability: 0.05,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: tokyo.id,
      forecastDate: forecastDates.plusTwo,
      temperature: 22,
      humidity: 68,
      windSpeed: 2.5,
      windDirection: 120,
      pressure: 1008,
      weatherMain: "Clouds",
      weatherDesc: "Partly cloudy",
      rainVolume: 0,
      probability: 0.15,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: tokyo.id,
      forecastDate: forecastDates.plusThree,
      temperature: 19,
      humidity: 80,
      windSpeed: 3.0,
      windDirection: 85,
      pressure: 1015,
      weatherMain: "Rain",
      weatherDesc: "Light rain showers",
      rainVolume: 5,
      probability: 0.6,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  const usa = await prismaClient.country.create({
    data: {
      name: "US",
    },
  });
  const newYork = await prismaClient.city.create({
    data: {
      name: "New York",
      countryId: "US",
      latitude: 40.7128,
      longitude: -74.006,
    },
  });

  await prismaClient.currentWeather.create({
    data: {
      cityId: newYork.id,
      timestamp: new Date(),
      temperature: 15,
      humidity: 85,
      windSpeed: 3.2,
      windDirection: 270,
      pressure: 1005,
      weatherMain: "Drizzle",
      weatherDesc: "Light drizzle and overcast",
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: newYork.id,
      forecastDate: forecastDates.tomorrow,
      temperature: 16.5,
      humidity: 80,
      windSpeed: 3.5,
      windDirection: 250,
      pressure: 1003,
      weatherMain: "Rain",
      weatherDesc: "Showers expected throughout the day",
      rainVolume: 15,
      probability: 0.7,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: newYork.id,
      forecastDate: forecastDates.plusTwo,
      temperature: 14,
      humidity: 75,
      windSpeed: 4.0,
      windDirection: 280,
      pressure: 1009,
      weatherMain: "Clouds",
      weatherDesc: "Mostly cloudy and breezy",
      rainVolume: 1,
      probability: 0.2,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });

  await prismaClient.forecast.create({
    data: {
      cityId: newYork.id,
      forecastDate: forecastDates.plusThree,
      temperature: 17,
      humidity: 70,
      windSpeed: 2.5,
      windDirection: 220,
      pressure: 1014,
      weatherMain: "Clear",
      weatherDesc: "Clear skies and warmer",
      rainVolume: 0,
      probability: 0.05,
      sunrise: generateSunrise(),
      sunset: generateSunset(),
      lastUpdated: new Date(),
    },
  });
}

run()
  .then(async () => {
    await prismaClient.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prismaClient.$disconnect();
    process.exit(1);
  });
