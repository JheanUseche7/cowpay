BEGIN;

CREATE UNIQUE INDEX "Mesero_restauranteId_email_key" ON "Mesero"("restauranteId", "email");
CREATE UNIQUE INDEX "Cocina_restauranteId_email_key" ON "Cocina"("restauranteId", "email");
CREATE UNIQUE INDEX "Cajero_restauranteId_email_key" ON "Cajero"("restauranteId", "email");

DROP INDEX "Mesero_email_key";
DROP INDEX "Cocina_email_key";
DROP INDEX "Cajero_email_key";

COMMIT;
