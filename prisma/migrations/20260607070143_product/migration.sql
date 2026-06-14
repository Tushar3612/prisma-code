-- CreateTable
CREATE TABLE `Product` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `uuid` CHAR(36) NOT NULL,
    `product_name` VARCHAR(100) NULL,
    `product_qty` INTEGER NOT NULL,
    `product_desc` JSON NOT NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `status` ENUM('inStock', 'outOfStock') NOT NULL DEFAULT 'inStock',
    `product_img` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `deletedAt` DATETIME(3) NULL,

    UNIQUE INDEX `Product_uuid_key`(`uuid`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
