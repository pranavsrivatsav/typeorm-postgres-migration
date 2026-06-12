import "reflect-metadata";
import { DataSource } from "typeorm";
import { Place } from "./entity/Place";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "admin",
  database: "migrations_practice",
  synchronize: false,
  logging: true,
  entities: [Place],
  migrations: ["src/migration/*.ts"],
});
