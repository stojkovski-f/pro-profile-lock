-- CreateTable
CREATE TABLE `Subscriber` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NULL,
    `interest` ENUM('plastic_in_industry', 'science', 'recruiter', 'industry_manager') NULL,
    `status` ENUM('blocked', 'allowed') NOT NULL DEFAULT 'blocked',
    `approvalTokenHash` VARCHAR(191) NOT NULL,
    `loginTokenHash` VARCHAR(191) NULL,
    `loginTokenExpiresAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Subscriber_email_key`(`email`),
    UNIQUE INDEX `Subscriber_approvalTokenHash_key`(`approvalTokenHash`),
    UNIQUE INDEX `Subscriber_loginTokenHash_key`(`loginTokenHash`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
