-- CreateTable
CREATE TABLE "AuditRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "uxScore" INTEGER NOT NULL,
    "accessibility" INTEGER NOT NULL,
    "conversion" INTEGER NOT NULL,
    "mobileScore" INTEGER NOT NULL,
    "summary" TEXT NOT NULL,
    "issuesJson" TEXT NOT NULL,
    "fixesJson" TEXT NOT NULL
);
