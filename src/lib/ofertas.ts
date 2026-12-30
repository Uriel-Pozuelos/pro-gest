import {prisma} from "./prisma";

export const obtenerOfertas = () => {
    return prisma.ofertaMayoreo.findMany({
        where: { activa: true},
        orderBy: { paresMinimos: "asc"}
    })
};