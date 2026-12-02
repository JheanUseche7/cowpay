-- CreateEnum
CREATE TYPE "EstadoRestaurante" AS ENUM ('ACTIVO', 'INACTIVO');

-- AlterTable
ALTER TABLE "Restaurante" ADD COLUMN     "estado" "EstadoRestaurante" NOT NULL DEFAULT 'ACTIVO';
