export interface Oferta {
    paresMinimos: number;
    descuentoPorcentaje: number;
}

const ofertas: Oferta[] = [
    {paresMinimos: 3, descuentoPorcentaje: 26},
    {paresMinimos: 6, descuentoPorcentaje: 37},
    {paresMinimos: 12, descuentoPorcentaje: 43}
]

export const formatearPesos = (cent : number) : string => 
    new Intl.NumberFormat("es-Mx", {style : "currency", currency: "MXN"}).format(cent/100);

export const elegirOferta = (pares:number, ofertas:Oferta[]): Oferta|null => {
    return ofertas.filter((oferta) => pares >= oferta.paresMinimos )
        .reduce<Oferta|null>((acc, actual) => {
            if(acc === null) return actual
            return actual.paresMinimos > acc.paresMinimos ? actual : acc
        }, null )
    
}

export const precioCentavosMayoreo = (precio:number, oferta:Oferta|null): number => {
    if (oferta === null) return precio
    return Math.round(precio * (1 - oferta.descuentoPorcentaje / 100))
}