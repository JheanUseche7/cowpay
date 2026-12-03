BEGIN;

UPDATE "SessionSuperAdmin"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

UPDATE "SessionAdmin"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

UPDATE "SessionMesero"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

UPDATE "SessionCocina"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

UPDATE "SessionCajero"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

UPDATE "SessionComensal"
SET "expiresAt" = "createdAt" + INTERVAL '2 hours'
WHERE "expiresAt" > "createdAt" + INTERVAL '2 hours';

COMMIT;
