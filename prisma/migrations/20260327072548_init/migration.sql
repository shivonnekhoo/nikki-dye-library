-- CreateTable
CREATE TABLE "DyeCode" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "outfitName" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT '其他',
    "description" TEXT,
    "imageUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "upvotes" INTEGER NOT NULL DEFAULT 0
);
