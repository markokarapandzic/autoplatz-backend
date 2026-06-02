import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOptionsSystem1779616267542 implements MigrationInterface {
  name = 'CreateOptionsSystem1779616267542';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "car_options" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "displayName" character varying NOT NULL, "category" character varying, "description" text, CONSTRAINT "PK_512184827fee88a7c1eda42eb8a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_c94dce62627f772bcb8ded7dcd" ON "car_options" ("name") `,
    );
    await queryRunner.query(
      `CREATE TABLE "car_option_values" ("id" SERIAL NOT NULL, "value" character varying NOT NULL, "displayName" character varying NOT NULL, "optionId" integer NOT NULL, CONSTRAINT "PK_4a64316fbf6dbcdbe7e3275efaa" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_e6c6d5ce2c6f3fd51564333538" ON "car_option_values" ("optionId", "value") `,
    );
    await queryRunner.query(
      `CREATE TABLE "car_post_options" ("id" SERIAL NOT NULL, "carPostId" integer NOT NULL, "optionValueId" integer NOT NULL, CONSTRAINT "PK_546f0522231727749348b1c02d2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_dda576ecc7c3ece35b2d947516" ON "car_post_options" ("carPostId", "optionValueId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "car_option_values" ADD CONSTRAINT "FK_ee036d91ea118a7700859e64641" FOREIGN KEY ("optionId") REFERENCES "car_options"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_options" ADD CONSTRAINT "FK_a00563762884b3f16b9d03dd984" FOREIGN KEY ("carPostId") REFERENCES "car_posts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_options" ADD CONSTRAINT "FK_7f990c75de6a2ee24b49d8e345a" FOREIGN KEY ("optionValueId") REFERENCES "car_option_values"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "car_post_options" DROP CONSTRAINT "FK_7f990c75de6a2ee24b49d8e345a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_options" DROP CONSTRAINT "FK_a00563762884b3f16b9d03dd984"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_option_values" DROP CONSTRAINT "FK_ee036d91ea118a7700859e64641"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_dda576ecc7c3ece35b2d947516"`,
    );
    await queryRunner.query(`DROP TABLE "car_post_options"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_e6c6d5ce2c6f3fd51564333538"`,
    );
    await queryRunner.query(`DROP TABLE "car_option_values"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_c94dce62627f772bcb8ded7dcd"`,
    );
    await queryRunner.query(`DROP TABLE "car_options"`);
  }
}
