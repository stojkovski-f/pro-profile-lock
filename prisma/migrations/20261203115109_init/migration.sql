-- CreateEnum
CREATE TYPE "Status" AS ENUM ('blocked', 'allowed');

-- CreateEnum
CREATE TYPE "Interest" AS ENUM ('plastic_in_industry', 'science', 'recruiter', 'industry_manager');

-- CreateTable
CREATE TABLE "Subscriber" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "interest" "Interest",
    "status" "Status" NOT NULL DEFAULT 'blocked',
    "approvalTokenHash" TEXT NOT NULL,
    "loginTokenHash" TEXT,
    "loginTokenExpiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Subscriber_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_email_key" ON "Subscriber"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_approvalTokenHash_key" ON "Subscriber"("approvalTokenHash");

-- CreateIndex
CREATE UNIQUE INDEX "Subscriber_loginTokenHash_key" ON "Subscriber"("loginTokenHash");
