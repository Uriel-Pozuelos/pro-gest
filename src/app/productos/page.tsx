import { buscarProductos } from "@/lib/productos";
import { obtenerOfertas } from "@/lib/ofertas";
import ListaProductos from "./ListaProductos";

interface Props {
    searchParams: Promise<{ q?: string; talla?: string }>;
}

export default async function ProductosPage({ searchParams }: Props) {
    const { q, talla } = await searchParams;

    const [productos, ofertas] = await Promise.all([
        buscarProductos(q ?? "", talla ? Number(talla) : undefined),
        obtenerOfertas(),
    ]);


    return (
        <main className="mx-auto max-w-3xl p-4">
        <form className="mb-4 flex gap-2">
            <input name="q" defaultValue={q} placeholder="Estilo o descripción" />
            <select name="talla" defaultValue={talla ?? ""}>
            <option value="">Todas las tallas</option>
            <option value="23">23</option>
            <option value="24">24</option>
            <option value="25">25</option>
            <option value="26">26</option>
            </select>
            <button type="submit">Buscar</button>
        </form>

        <ul>
            <ListaProductos
                productos={productos}
                ofertas={ofertas}
            />
        </ul>
        </main>
    );
}