import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCarPostsTables1779615536408 implements MigrationInterface {
  name = 'CreateCarPostsTables1779615536408';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."car_posts_status_enum" AS ENUM('draft', 'active', 'sold', 'expired', 'removed')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."car_posts_promotiontier_enum" AS ENUM('regular', 'promoted', 'premium')`,
    );
    await queryRunner.query(
      `CREATE TABLE "car_posts" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "year" integer NOT NULL, "color" character varying, "mileage" integer NOT NULL, "price" numeric(12,2) NOT NULL, "registrationValidUntil" date, "description" text, "markings" text, "locationAddress" character varying, "status" "public"."car_posts_status_enum" NOT NULL DEFAULT 'draft', "promotionTier" "public"."car_posts_promotiontier_enum" NOT NULL DEFAULT 'regular', "soldAt" TIMESTAMP WITH TIME ZONE, "soldPrice" numeric(12,2), "expiresAt" TIMESTAMP WITH TIME ZONE, "publishedAt" TIMESTAMP WITH TIME ZONE, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "userId" integer NOT NULL, "modelId" integer NOT NULL, "engineTypeId" integer, "fuelTypeId" integer NOT NULL, "transmissionId" integer, "drivetrainId" integer, "carTypeId" integer, "emissionClassId" integer, "originCountryId" integer, "locationCountryId" integer, "locationRegionId" integer, CONSTRAINT "PK_6d4b5b6f0f396d3ad823d3a2732" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_7106126eb162251a196853a0f3" ON "car_posts" ("userId") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_00c3bf60df5f583869bbecdf4f" ON "car_posts" ("status", "publishedAt") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_496f2949dc63c3bebfd1177e19" ON "car_posts" ("modelId", "year", "status") `,
    );
    await queryRunner.query(
      `CREATE TABLE "car_post_prices" ("id" SERIAL NOT NULL, "price" numeric(12,2) NOT NULL, "changedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "carPostId" integer NOT NULL, CONSTRAINT "PK_cdddc83d570c7db06b01324fbe2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_ffb378cb1ee25de61119a9d24d" ON "car_post_prices" ("carPostId", "changedAt") `,
    );
    await queryRunner.query(
      `CREATE TABLE "car_post_images" ("id" SERIAL NOT NULL, "isPrimary" boolean NOT NULL DEFAULT false, "sortOrder" integer NOT NULL DEFAULT '0', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "carPostId" integer NOT NULL, "fileId" uuid NOT NULL, CONSTRAINT "PK_17f35253adb88531fcbd374d64f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_e25970e3077cf60ba1b82d83b5" ON "car_post_images" ("carPostId", "isPrimary") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_78449033c5c4d2aaf00636ad1a" ON "car_post_images" ("carPostId", "sortOrder") `,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_7106126eb162251a196853a0f32" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_2467802535245f6bdd3353125ff" FOREIGN KEY ("modelId") REFERENCES "models"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_4bce33ad4b1cb0fb13ad0a93113" FOREIGN KEY ("engineTypeId") REFERENCES "engine_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_f7dbb3dd164ee189a62d0e9eabc" FOREIGN KEY ("fuelTypeId") REFERENCES "fuel_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_0d6109aa8402cb0bc91c6be99ad" FOREIGN KEY ("transmissionId") REFERENCES "transmissions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_1ae17cc8ac7532034229eb0b599" FOREIGN KEY ("drivetrainId") REFERENCES "drivetrains"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_b6adc7632af48acc18a7fcd64a6" FOREIGN KEY ("carTypeId") REFERENCES "car_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_92ec3fb1df59eda06ab25013ac5" FOREIGN KEY ("emissionClassId") REFERENCES "emission_classes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_34c225aa889fccda24e2d58123e" FOREIGN KEY ("originCountryId") REFERENCES "countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_a5b7a2009f4b2be3b47c529ce71" FOREIGN KEY ("locationCountryId") REFERENCES "countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" ADD CONSTRAINT "FK_e72ed597a14b4faf8c2d7a61309" FOREIGN KEY ("locationRegionId") REFERENCES "regions"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_prices" ADD CONSTRAINT "FK_9d3a9b8de459bf406352e735edc" FOREIGN KEY ("carPostId") REFERENCES "car_posts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_images" ADD CONSTRAINT "FK_742168de4cbe929cedbb4d63d5c" FOREIGN KEY ("carPostId") REFERENCES "car_posts"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_images" ADD CONSTRAINT "FK_e85a1e183a74ee4a929a65c7dfb" FOREIGN KEY ("fileId") REFERENCES "file"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "car_post_images" DROP CONSTRAINT "FK_e85a1e183a74ee4a929a65c7dfb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_images" DROP CONSTRAINT "FK_742168de4cbe929cedbb4d63d5c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_post_prices" DROP CONSTRAINT "FK_9d3a9b8de459bf406352e735edc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_e72ed597a14b4faf8c2d7a61309"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_a5b7a2009f4b2be3b47c529ce71"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_34c225aa889fccda24e2d58123e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_92ec3fb1df59eda06ab25013ac5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_b6adc7632af48acc18a7fcd64a6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_1ae17cc8ac7532034229eb0b599"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_0d6109aa8402cb0bc91c6be99ad"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_f7dbb3dd164ee189a62d0e9eabc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_4bce33ad4b1cb0fb13ad0a93113"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_2467802535245f6bdd3353125ff"`,
    );
    await queryRunner.query(
      `ALTER TABLE "car_posts" DROP CONSTRAINT "FK_7106126eb162251a196853a0f32"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_78449033c5c4d2aaf00636ad1a"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_e25970e3077cf60ba1b82d83b5"`,
    );
    await queryRunner.query(`DROP TABLE "car_post_images"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ffb378cb1ee25de61119a9d24d"`,
    );
    await queryRunner.query(`DROP TABLE "car_post_prices"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_496f2949dc63c3bebfd1177e19"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_00c3bf60df5f583869bbecdf4f"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7106126eb162251a196853a0f3"`,
    );
    await queryRunner.query(`DROP TABLE "car_posts"`);
    await queryRunner.query(
      `DROP TYPE "public"."car_posts_promotiontier_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."car_posts_status_enum"`);
  }
}
