-- CreateTable
CREATE TABLE "city" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "countryId" TEXT NOT NULL,
    "latitude" DECIMAL(8,5) NOT NULL,
    "longitude" DECIMAL(9,5) NOT NULL,
    "last_searched" TIMESTAMP(3) NOT NULL,
    "search_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "city_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "country" (
    "name" TEXT NOT NULL,

    CONSTRAINT "country_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "current_weather" (
    "id" UUID NOT NULL,
    "city_id" UUID NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "temperature" DECIMAL(4,1) NOT NULL,
    "humidity" INTEGER NOT NULL,
    "wind_speed" DECIMAL(4,1) NOT NULL,
    "wind_direction" INTEGER NOT NULL,
    "pressure" INTEGER NOT NULL,
    "weather_main" TEXT NOT NULL,
    "weather_desc" TEXT NOT NULL,
    "sunrise" TIMESTAMP(3) NOT NULL,
    "sunset" TIMESTAMP(3) NOT NULL,
    "lastUpdated" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "current_weather_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "forecast" (
    "id" UUID NOT NULL,
    "city_id" UUID NOT NULL,
    "forecastDate" TIMESTAMP(3) NOT NULL,
    "temperature" DECIMAL(4,1) NOT NULL,
    "humidity" INTEGER NOT NULL,
    "wind_speed" DECIMAL(4,1) NOT NULL,
    "wind_direction" INTEGER NOT NULL,
    "pressure" INTEGER NOT NULL,
    "weather_main" TEXT NOT NULL,
    "weather_desc" TEXT NOT NULL,
    "rainVolume" INTEGER NOT NULL,
    "probability" DECIMAL(3,2) NOT NULL,
    "sunrise" TIMESTAMP(3) NOT NULL,
    "sunset" TIMESTAMP(3) NOT NULL,
    "lastUpdated" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "forecast_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "city_name_countryId_key" ON "city"("name", "countryId");

-- CreateIndex
CREATE UNIQUE INDEX "city_latitude_longitude_key" ON "city"("latitude", "longitude");

-- CreateIndex
CREATE UNIQUE INDEX "current_weather_city_id_key" ON "current_weather"("city_id");

-- CreateIndex
CREATE UNIQUE INDEX "forecast_city_id_key" ON "forecast"("city_id");

-- AddForeignKey
ALTER TABLE "city" ADD CONSTRAINT "city_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "country"("name") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "current_weather" ADD CONSTRAINT "current_weather_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "city"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "forecast" ADD CONSTRAINT "forecast_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "city"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
