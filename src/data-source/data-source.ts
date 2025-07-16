import "reflect-metadata";
import { DataSource } from "typeorm";

import { config } from "@config";
import { Categories, Deals, Products, SKUImages, SKUs } from "@entities";

const AppDataSource = new DataSource({
  type: "postgres",
  host: config.DB_HOST,
  port: parseInt(config.DB_PORT || "5432"),
  username: config.DB_USERNAME,
  password: config.DB_PASSWORD,
  database: config.DB_DATABASE,

  synchronize: config.env === "development",
  logging: config.env === "development",
  entities: [Categories, Products, SKUs, SKUImages, Deals],
  migrations: ["src/migrations/*.ts"],
  subscribers: [],
});

export { AppDataSource };
