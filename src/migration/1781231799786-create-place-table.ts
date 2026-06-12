import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePlaceTable1781231799786 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE place (
                id serial,
                name varchar(255),
                lat numeric(10, 7),
                lon numeric(10, 7)
            );
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
                DROP TABLE place;
            `);
  }
}
