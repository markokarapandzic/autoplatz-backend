import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCatalogTables1779548614584 implements MigrationInterface {
  name = 'CreateCatalogTables1779548614584';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "transmissions" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_c4fa2c4c7bc20d6592041cc02f4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_209fd5ceee81ff9fc1d8812420" ON "transmissions" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "countries" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "code" character varying(2) NOT NULL, CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_fa1376321185575cf2226b1491" ON "countries" ("name") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_b47cbb5311bad9c9ae17b8c1ed" ON "countries" ("code") `,
    );
    await queryRunner.query(
      `CREATE TABLE "regions" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "countryId" integer NOT NULL, CONSTRAINT "PK_4fcd12ed6a046276e2deb08801c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_5e91a9ac72799145fe66c5e031" ON "regions" ("countryId", "name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "makes" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "isPopular" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_daf82f2b6bffcb458f78c6bd964" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_d59cb129eb7b945050392c649c" ON "makes" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "models" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "isPopular" boolean NOT NULL DEFAULT false, "makeId" integer NOT NULL, CONSTRAINT "PK_ef9ed7160ea69013636466bf2d5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7dc1f77704910a4479c37fdeea" ON "models" ("makeId", "name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "fuel_types" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_3fe6c1ea0352a37a7d5da9c6e06" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0b759a5b46e2935348c89d32b1" ON "fuel_types" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "engine_types" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "engineCc" integer, "horsePower" integer NOT NULL, "modelId" integer NOT NULL, "fuelTypeId" integer NOT NULL, CONSTRAINT "PK_cd5ba60fb52bc6ab1912d3aa6b6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_8c2f0d40720bb0430459892e28" ON "engine_types" ("modelId", "name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "emission_classes" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_76354322be13d92a16dab4ab8e8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ebe3d4cb032a8c93a80ee86191" ON "emission_classes" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "drivetrains" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_6ca56cb628487741199d2184973" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_61280ee2dd73f6835bd90f5949" ON "drivetrains" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "car_types" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_4cf27897f7f3a780e07b83e2706" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_921d6253a98ecfc574485ecb3d" ON "car_types" ("name") `,
    );
    await queryRunner.query(
      `ALTER TABLE "regions" ADD CONSTRAINT "FK_449a1b5dc2cb097bb2783f60cde" FOREIGN KEY ("countryId") REFERENCES "countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "models" ADD CONSTRAINT "FK_9662c555d506533dfe49f9343ca" FOREIGN KEY ("makeId") REFERENCES "makes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "engine_types" ADD CONSTRAINT "FK_2b7509074f892a09f3fe82b68d5" FOREIGN KEY ("modelId") REFERENCES "models"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "engine_types" ADD CONSTRAINT "FK_dd85c510802a5698598b49a92fc" FOREIGN KEY ("fuelTypeId") REFERENCES "fuel_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "engine_types" DROP CONSTRAINT "FK_dd85c510802a5698598b49a92fc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "engine_types" DROP CONSTRAINT "FK_2b7509074f892a09f3fe82b68d5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "models" DROP CONSTRAINT "FK_9662c555d506533dfe49f9343ca"`,
    );
    await queryRunner.query(
      `ALTER TABLE "regions" DROP CONSTRAINT "FK_449a1b5dc2cb097bb2783f60cde"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_921d6253a98ecfc574485ecb3d"`,
    );
    await queryRunner.query(`DROP TABLE "car_types"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_61280ee2dd73f6835bd90f5949"`,
    );
    await queryRunner.query(`DROP TABLE "drivetrains"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ebe3d4cb032a8c93a80ee86191"`,
    );
    await queryRunner.query(`DROP TABLE "emission_classes"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8c2f0d40720bb0430459892e28"`,
    );
    await queryRunner.query(`DROP TABLE "engine_types"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0b759a5b46e2935348c89d32b1"`,
    );
    await queryRunner.query(`DROP TABLE "fuel_types"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7dc1f77704910a4479c37fdeea"`,
    );
    await queryRunner.query(`DROP TABLE "models"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_d59cb129eb7b945050392c649c"`,
    );
    await queryRunner.query(`DROP TABLE "makes"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_5e91a9ac72799145fe66c5e031"`,
    );
    await queryRunner.query(`DROP TABLE "regions"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_b47cbb5311bad9c9ae17b8c1ed"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_fa1376321185575cf2226b1491"`,
    );
    await queryRunner.query(`DROP TABLE "countries"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_209fd5ceee81ff9fc1d8812420"`,
    );
    await queryRunner.query(`DROP TABLE "transmissions"`);
  }
}
