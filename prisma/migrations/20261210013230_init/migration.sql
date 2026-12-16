-- CreateTable
CREATE TABLE "Zapato" (
    "id" SERIAL NOT NULL,
    "estilo" TEXT NOT NULL,
    "talla" INTEGER NOT NULL,
    "existencias" INTEGER NOT NULL,

    CONSTRAINT "Zapato_pkey" PRIMARY KEY ("id")
);
