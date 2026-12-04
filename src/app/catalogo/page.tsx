import { meta } from '../meta';
import { Listado, type Filtros } from './listado';
export const metadata=meta('Catálogo de dispositivos','Consulta dispositivos para esterilización por familia, nombre o referencia.','/catalogo');
export default async function Catalogo({searchParams}:{searchParams:Promise<Filtros>}){return <Listado filtros={await searchParams}/>;}
