-- CreateTable
CREATE TABLE "ProfileSummary" (
    "id" TEXT NOT NULL,
    "eyebrow" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "welcome" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "keywords" TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProfileSummary_pkey" PRIMARY KEY ("id")
);

INSERT INTO "ProfileSummary" ("id", "eyebrow", "name", "welcome", "summary", "keywords", "updatedAt") VALUES
(
    'profile',
    'Polymer chemistry · Materials innovation',
    'Tiziana Fuoco',
    'Welcome to my professional blog and profile.',
    'I''m a chemist and PhD working at the intersection of polymer science, plastics and material performance. I explore practical ways to make commercial materials work better while reducing their environmental impact.',
    ARRAY['Polymer science', 'Industrial applications', 'Circular materials'],
    CURRENT_TIMESTAMP
);
