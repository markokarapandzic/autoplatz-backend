# AutoPlatz Backend

NestJS 11 API based on **brocoders/nestjs-boilerplate** (relational/Postgres path — ignore the Mongoose/document path). Boilerplate docs: [brocoders/nestjs-boilerplate](https://github.com/brocoders/nestjs-boilerplate). See `../CLAUDE.md` for project-wide context, schema, and decisions.

## Architecture: hexagonal

Every feature module follows this layout. Don't deviate.

```
src/<feature>/
  domain/                                       Pure domain model (Swagger + class-transformer only)
    <feature>.ts
  dto/                                          Validated request shapes
    create-<feature>.dto.ts
    update-<feature>.dto.ts
    query-<feature>.dto.ts
  infrastructure/
    persistence/
      <feature>.repository.ts                   Abstract port (the only thing service depends on)
      relational/
        entities/<feature>.entity.ts            TypeORM @Entity
        mappers/<feature>.mapper.ts             domain ↔ entity converters
        repositories/<feature>.repository.ts    Concrete TypeORM impl of the port
        relational-persistence.module.ts        Wires concrete to port
  <feature>.controller.ts
  <feature>.service.ts                          Depends on abstract port, never TypeORM directly
  <feature>.module.ts
```

Reference implementation: `src/users/`. Read it before writing new modules.

## Generators (use these, don't hand-write)

```bash
# Scaffold a new feature module (entire hexagonal layout)
npm run generate:resource:relational

# Add a property across all relevant files of an existing module
npm run add:property:to-relational
```

These are Hygen templates. They produce the exact pattern above. After scaffolding, edit the entity to match the schema in the root CLAUDE.md, then generate a migration.

## Migration workflow

Source of truth is the TypeORM entity. Never write SQL ad-hoc.

```bash
# 1. Edit src/<feature>/infrastructure/persistence/relational/entities/<feature>.entity.ts
# 2. Generate a migration from the diff
npm run migration:generate -- src/database/migrations/<DescriptiveName>
# 3. Review the generated SQL
# 4. Apply
npm run migration:run
# 5. Commit both the entity changes and the migration file
```

Other commands: `migration:create` (empty migration for custom SQL), `migration:revert`, `schema:drop`.

`synchronize: false` is set — never enable schema sync. Production correctness depends on migrations.

## Seeding

Catalog tables (countries, makes, models, fuel_types, car_types, etc.) need seed data.

```bash
npm run seed:create:relational   # scaffold a new seeder
npm run seed:run:relational      # run all seeders
```

Seeders should be idempotent (check existence before insert). Treat catalog IDs as stable across reruns.

## Auth

Built-in. Don't add Clerk or any external auth. Key files:

- `src/auth/` — controller, service, JWT + refresh strategies
- `src/auth/auth-providers.enum.ts` — email, google, facebook, apple
- `src/session/` — session entity for refresh tokens
- `src/users/infrastructure/persistence/relational/entities/user.entity.ts` — `password`, `provider`, `socialId`

Email/password registration, confirm email, forgot password, password change all already wired.

## Files / uploads

`src/files/` ships with three drivers (local, S3, S3-presigned) selectable via `FILE_DRIVER` env. For car post images use S3-presigned in production: backend signs upload URLs, client uploads direct to S3. Files saved as `FileEntity` rows; our `car_post_images` table references `file_id`.

## Conventions

- **Domain models** are pure TypeScript classes. Decorators allowed: `@ApiProperty` (Swagger), `@Expose` / `@Exclude` (class-transformer). **No** TypeORM decorators in `domain/`.
- **Entities** mirror the schema 1:1, live only in `infrastructure/persistence/relational/entities/`. Extend `EntityRelationalHelper`.
- **Mappers** are static-method classes: `toDomain(entity)` and `toPersistence(domain)`. Wire eager relations there.
- **Service layer** types use domain models, not entities. The repository port returns domain models.
- **Pagination**: use `IPaginationOptions` from `src/utils/types/pagination-options.ts`. Listings endpoints return `{ data: T[], hasNextPage: boolean }` via the `infinityPagination` helper (`src/utils/infinity-pagination.ts`). Controllers fetch `limit + 1` rows (the helper signals `hasNextPage` when count equals limit), cap limit at 50, and default page/limit to 1/10. Query DTOs use `page` and `limit` as plain number query params (`@Transform` to Number), plus a JSON-serialised `filters` object and `sort` array following the pattern in `src/users/dto/query-user.dto.ts`. Frontend: [brocoders/extensive-react-boilerplate](https://github.com/brocoders/extensive-react-boilerplate) — uses TanStack Query 5; `use-fetch.ts` handles token refresh and injects `Authorization` + `x-custom-lang` headers automatically.
- **Soft delete**: `@DeleteDateColumn() deletedAt: Date;` on entities that need it (users, car_posts). Repositories should filter out deleted by default.
- **Swagger**: every DTO field gets `@ApiProperty` with example or `@ApiPropertyOptional`. Controllers get `@ApiTags`, `@ApiBearerAuth` where relevant.
- **Validation**: every DTO field gets at least one `class-validator` decorator. Use `@Type(() => ...)` for nested transforms.
- **IDs**: integers for relational. The boilerplate also handles the document/string-id path — leave the `idType` swap helper alone but ignore the document branch.
- **i18n**: error messages go through `nestjs-i18n`. Look at how `auth` does it before adding new strings.
- **Indexes**: declared on entities via `@Index(...)`. Composite indexes go above the class decorator. Match the index list in the root CLAUDE.md schema.

## Things specific to this project

- **Price history**: when `car_posts.price` changes, append a row to `car_post_prices`. Implement via TypeORM `EventSubscriber` (not in service code) so it can't be bypassed.
- **`location_*` columns on car_posts** override the user's default location. Fallback logic lives in the service, not the entity.
- **`engine_type_id` is nullable** on `car_posts`. Don't accidentally make it required when generating.
- **`fuel_type_id` is required** on `car_posts` even though engine implies it — sellers often don't know the exact engine variant.
- **Enums**: use Postgres enums via TypeORM `type: 'enum'`. The three project enums are `car_post_status`, `auth_provider`, `promotion_tier`.

## Commands reference

```bash
npm run start:dev              # watch mode
npm run start:swc              # faster watch via swc
npm run lint                   # eslint
npm run test                   # unit
npm run test:e2e               # e2e (needs docker-compose up)
npm run test:e2e:relational:docker  # full e2e in containers
```

Swagger docs at `http://localhost:3000/docs` once running.

## Env

Copy `env-example-relational` → `.env`. Make sure `DATABASE_TYPE=postgres`. App-config helper: `npm run app:config` walks through env setup interactively.