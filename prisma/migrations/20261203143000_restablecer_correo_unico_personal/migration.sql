BEGIN;

CREATE UNIQUE INDEX "Mesero_email_key" ON "Mesero"("email");
CREATE UNIQUE INDEX "Cocina_email_key" ON "Cocina"("email");
CREATE UNIQUE INDEX "Cajero_email_key" ON "Cajero"("email");

DROP INDEX "Mesero_restauranteId_email_key";
DROP INDEX "Cocina_restauranteId_email_key";
DROP INDEX "Cajero_restauranteId_email_key";

COMMIT;
