import { MigrationInterface, QueryRunner } from "typeorm";

export class AddLocColumn1781234251639 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query(
      `
        -- Step 1: add the column (nullable so existing rows are accepted)
        ALTER TABLE place ADD COLUMN loc point;

        -- Step 2: backfill from existing lat/lon
        UPDATE place SET loc = point(lon, lat);
     `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.query("ALTER TABLE place drop column loc");
  }
}
