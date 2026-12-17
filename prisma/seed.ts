import "dotenv/config";
import { prisma } from "../src/lib/prisma";

const TALLAS = [23, 24, 25, 26];

const OFERTAS = [
  { paresMinimos: 3, descuentoPorcentaje: 26 },
  { paresMinimos: 6, descuentoPorcentaje: 37 },
  { paresMinimos: 12, descuentoPorcentaje: 43 },
];

const PRODUCTOS = [
  {
    nombre: "2501r nairobi late",
    descripcion: "mini tacon color late",
    precioMenudeoCentavos: 45000,
  },
  {
    nombre: "2501r nairobi negro",
    descripcion: "mini tacon negro",
    precioMenudeoCentavos: 45000,
  },
  {
    nombre: "3010r nairobi beige",
    descripcion: "mini tacon beige",
    precioMenudeoCentavos: 38050,
  },
];

async function main() {
  const tienda = await prisma.almacen.upsert({
    where: { nombre: "Tienda" },
    update: {},
    create: { nombre: "Tienda" },
  });

  await prisma.almacen.upsert({
    where: { nombre: "WhatsApp/Apartados" },
    update: {},
    create: { nombre: "WhatsApp/Apartados" },
  });

  for (const oferta of OFERTAS) {
    await prisma.ofertaMayoreo.upsert({
      where: { paresMinimos: oferta.paresMinimos },
      update: {},
      create: oferta,
    });
  }

  for (const datos of PRODUCTOS) {
    const producto = await prisma.producto.upsert({
      where: { nombre: datos.nombre },
      update: {},
      create: datos,
    });

    for (const talla of TALLAS) {
      const variante = await prisma.variante.upsert({
        where: { productoId_talla: { productoId: producto.id, talla } },
        update: {},
        create: {
          productoId: producto.id,
          talla,
          codigoBarras: `BC-${producto.id}-${talla}`,
        },
      });

      const yaExiste = await prisma.existencia.findUnique({
        where: {
          varianteId_almacenId: {
            varianteId: variante.id,
            almacenId: tienda.id,
          },
        },
      });

      if (!yaExiste) {
        await prisma.$transaction([
          prisma.existencia.create({
            data: { varianteId: variante.id, almacenId: tienda.id, cantidad: 5 },
          }),
          prisma.movimientoInventario.create({
            data: {
              varianteId: variante.id,
              almacenId: tienda.id,
              tipo: "ENTRADA",
              cantidad: 5,
              motivo: "Inventario inicial (seed)",
            },
          }),
        ]);
      }
    }
  }

  console.log("Seed terminado");
}

main().finally(() => prisma.$disconnect());