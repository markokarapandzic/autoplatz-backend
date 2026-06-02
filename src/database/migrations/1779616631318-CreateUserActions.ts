import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserActions1779616631318 implements MigrationInterface {
  name = 'CreateUserActions1779616631318';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "offers" ("id" SERIAL NOT NULL, "amount" numeric(12,2) NOT NULL, "message" text, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "carPostId" integer NOT NULL, "userId" integer NOT NULL, CONSTRAINT "PK_4c88e956195bba85977da21b8f4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "favourites" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "userId" integer NOT NULL, "carPostId" integer NOT NULL, CONSTRAINT "PK_173e5d5cc35490bf1de2d2d3739" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_24e8248627ded2abcede8555b4" ON "favourites" ("userId", "createdAt") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_2ef4c33ffd0f3b97869f7a4f06" ON "favourites" ("userId", "carPostId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "offers" ADD CONSTRAINT "FK_2b9dfae1319dff2cd41aae60120" FOREIGN KEY ("carPostId") REFERENCES "car_posts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "offers" ADD CONSTRAINT "FK_dee629b1248f4ad48268faa9ea1" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "favourites" ADD CONSTRAINT "FK_b75b5e4a2475d03acfe11eac1d1" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "favourites" ADD CONSTRAINT "FK_29ba1abeddedfa3a8fc9ba40d5b" FOREIGN KEY ("carPostId") REFERENCES "car_posts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "favourites" DROP CONSTRAINT "FK_29ba1abeddedfa3a8fc9ba40d5b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "favourites" DROP CONSTRAINT "FK_b75b5e4a2475d03acfe11eac1d1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "offers" DROP CONSTRAINT "FK_dee629b1248f4ad48268faa9ea1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "offers" DROP CONSTRAINT "FK_2b9dfae1319dff2cd41aae60120"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_2ef4c33ffd0f3b97869f7a4f06"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_24e8248627ded2abcede8555b4"`,
    );
    await queryRunner.query(`DROP TABLE "favourites"`);
    await queryRunner.query(`DROP TABLE "offers"`);
  }
}
