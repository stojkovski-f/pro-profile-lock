-- CreateEnum
CREATE TYPE "ResumeKind" AS ENUM ('experience', 'education');

-- CreateTable
CREATE TABLE "ResumeEntry" (
    "id" TEXT NOT NULL,
    "kind" "ResumeKind" NOT NULL,
    "years" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "detail" TEXT NOT NULL DEFAULT '',
    "position" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ResumeEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ResumeEntry_kind_position_idx" ON "ResumeEntry"("kind", "position");

-- Seed the current profile copy
INSERT INTO "ResumeEntry" ("id", "kind", "years", "title", "detail", "position", "updatedAt") VALUES
('seed-experience-1', 'experience', '2021 — Present', 'Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.', 0, CURRENT_TIMESTAMP),
('seed-experience-2', 'experience', '2017 — 2021', 'Ullamco laboris nisi ut aliquip', 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.', 1, CURRENT_TIMESTAMP),
('seed-experience-3', 'experience', '2014 — 2017', 'Sunt in culpa qui officia', 'Deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.', 2, CURRENT_TIMESTAMP),
('seed-education-1', 'education', 'Doctor of Philosophy', 'Chemistry', 'Polymer synthesis and structure–property relationships, with research on materials that keep commercial performance while lowering environmental impact.', 0, CURRENT_TIMESTAMP),
('seed-education-2', 'education', 'Master of Science', 'Chemistry', 'Advanced organic and materials chemistry, including characterization of macromolecules and how processing changes their behaviour.', 1, CURRENT_TIMESTAMP),
('seed-education-3', 'education', 'Bachelor of Science', 'Chemistry', 'Foundation in physical, organic, and analytical chemistry, with laboratory work in synthesis and measurement.', 2, CURRENT_TIMESTAMP);
