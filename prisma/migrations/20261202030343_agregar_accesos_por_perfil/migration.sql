-- CreateTable
CREATE TABLE "CredencialAdmin" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "password" TEXT,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CredencialAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionAdmin" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SessionAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificacionAdmin" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificacionAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CredencialMesero" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "password" TEXT,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CredencialMesero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionMesero" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SessionMesero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificacionMesero" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificacionMesero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CredencialCocina" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "password" TEXT,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CredencialCocina_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionCocina" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SessionCocina_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificacionCocina" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificacionCocina_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CredencialCajero" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "password" TEXT,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CredencialCajero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionCajero" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SessionCajero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificacionCajero" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificacionCajero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CredencialComensal" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "password" TEXT,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CredencialComensal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionComensal" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "SessionComensal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificacionComensal" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VerificacionComensal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CredencialAdmin_accountId_key" ON "CredencialAdmin"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "SessionAdmin_token_key" ON "SessionAdmin"("token");

-- CreateIndex
CREATE INDEX "VerificacionAdmin_identifier_idx" ON "VerificacionAdmin"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "CredencialMesero_accountId_key" ON "CredencialMesero"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "SessionMesero_token_key" ON "SessionMesero"("token");

-- CreateIndex
CREATE INDEX "VerificacionMesero_identifier_idx" ON "VerificacionMesero"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "CredencialCocina_accountId_key" ON "CredencialCocina"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "SessionCocina_token_key" ON "SessionCocina"("token");

-- CreateIndex
CREATE INDEX "VerificacionCocina_identifier_idx" ON "VerificacionCocina"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "CredencialCajero_accountId_key" ON "CredencialCajero"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "SessionCajero_token_key" ON "SessionCajero"("token");

-- CreateIndex
CREATE INDEX "VerificacionCajero_identifier_idx" ON "VerificacionCajero"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "CredencialComensal_accountId_key" ON "CredencialComensal"("accountId");

-- CreateIndex
CREATE UNIQUE INDEX "SessionComensal_token_key" ON "SessionComensal"("token");

-- CreateIndex
CREATE INDEX "VerificacionComensal_identifier_idx" ON "VerificacionComensal"("identifier");

-- AddForeignKey
ALTER TABLE "CredencialAdmin" ADD CONSTRAINT "CredencialAdmin_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SessionAdmin" ADD CONSTRAINT "SessionAdmin_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Admin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CredencialMesero" ADD CONSTRAINT "CredencialMesero_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Mesero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SessionMesero" ADD CONSTRAINT "SessionMesero_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Mesero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CredencialCocina" ADD CONSTRAINT "CredencialCocina_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Cocina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SessionCocina" ADD CONSTRAINT "SessionCocina_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Cocina"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CredencialCajero" ADD CONSTRAINT "CredencialCajero_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Cajero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SessionCajero" ADD CONSTRAINT "SessionCajero_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Cajero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CredencialComensal" ADD CONSTRAINT "CredencialComensal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Comensal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SessionComensal" ADD CONSTRAINT "SessionComensal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Comensal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
