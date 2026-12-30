import {prisma} from "./prisma"

export const buscarProductos = async (texto:string, talla?:number) => {
    const palabras = texto.trim().split(" ").filter((p) => p !== "");

    return prisma.producto.findMany({
        where: {
            activo: true,
            AND: palabras.map((p) => ({
                OR: [
                    {nombre: {contains: p, mode: "insensitive"}},
                    {descripcion: {contains: p, mode: "insensitive"}}
                ]
            })),
            ...(talla !== undefined && Number.isFinite(talla)
                ? {variantes: { some: {talla} } }
                : {}),
        },
        orderBy: {nombre:"asc"},
        include: {
            variantes: {
                orderBy: { talla : "asc"},
                include: { existencias: true}
            }
        }
    })
    
}