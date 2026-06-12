import { MigrationInterface, QueryRunner } from "typeorm";

export class DropLatLonColumns1781235416838 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`
            -- step 1: make loc field as not null
            Alter table place alter column loc set not null;
            
            -- step 2: drop lat and lon fields
            Alter table place
                drop column lat,
                drop column lon;
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(`
            -- step 1: add lat and lon fields
            Alter table place 
                add column lat numeric(10, 7),
                add column lon numeric(10, 7);

            -- step 2: populate lat and lon from the loc point column
            UPDATE place SET lat = (loc[1]), lon = (loc[0]);
        `);
  }
}
