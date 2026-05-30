-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "password" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_AuditRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "uxScore" INTEGER NOT NULL,
    "accessibility" INTEGER NOT NULL,
    "conversion" INTEGER NOT NULL,
    "mobileScore" INTEGER NOT NULL,
    "summary" TEXT NOT NULL,
    "issuesJson" TEXT NOT NULL,
    "fixesJson" TEXT NOT NULL,
    "screenshotUrl" TEXT,
    "visualCritique" TEXT,
    "pagesJson" TEXT,
    "userId" TEXT,
    CONSTRAINT "AuditRecord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_AuditRecord" ("accessibility", "conversion", "createdAt", "fixesJson", "id", "issuesJson", "mobileScore", "pagesJson", "screenshotUrl", "summary", "url", "uxScore", "visualCritique") SELECT "accessibility", "conversion", "createdAt", "fixesJson", "id", "issuesJson", "mobileScore", "pagesJson", "screenshotUrl", "summary", "url", "uxScore", "visualCritique" FROM "AuditRecord";
DROP TABLE "AuditRecord";
ALTER TABLE "new_AuditRecord" RENAME TO "AuditRecord";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
