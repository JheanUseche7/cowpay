BEGIN;

CREATE TYPE "CargoPersonal" AS ENUM ('MESERO', 'COCINA', 'CAJA');

ALTER TABLE "Mesero" ADD COLUMN "activo" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "Cocina" ADD COLUMN "activo" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "Cajero" ADD COLUMN "activo" BOOLEAN NOT NULL DEFAULT true;

CREATE TABLE "SolicitudClavePersonal" (
    "cargo" "CargoPersonal" NOT NULL,
    "cuentaId" TEXT NOT NULL,
    "restauranteId" TEXT NOT NULL,
    "solicitadaEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tokenHash" TEXT,
    "venceEn" TIMESTAMP(3),
    CONSTRAINT "SolicitudClavePersonal_pkey" PRIMARY KEY ("cargo", "cuentaId"),
    CONSTRAINT "SolicitudClavePersonal_restauranteId_fkey" FOREIGN KEY ("restauranteId")
      REFERENCES "Restaurante"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "SolicitudClavePersonal_tokenHash_key" ON "SolicitudClavePersonal"("tokenHash");
CREATE INDEX "SolicitudClavePersonal_restauranteId_solicitadaEn_idx"
    ON "SolicitudClavePersonal"("restauranteId", "solicitadaEn");

COMMIT;
