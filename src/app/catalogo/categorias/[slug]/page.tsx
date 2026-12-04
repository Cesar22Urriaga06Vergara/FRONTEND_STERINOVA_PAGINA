import { apiGet, type Categoria } from '../../../api';
import { meta } from '../../../meta';
import { Listado, type Filtros } from '../../listado';
type Props={params:Promise<{slug:string}>;searchParams:Promise<Filtros>};
export async function generateMetadata({params}:Props) {
  const {slug}=await params;
  const {data}=await apiGet<Categoria[]>('/categorias');
  return meta(data?.find(c=>c.slug===slug)?.nombre??'Familia del catálogo','Consulta los dispositivos de esta familia.','/catalogo/categorias/'+slug);
}
export default async function CategoriaPage({params,searchParams}:Props){return <Listado slug={(await params).slug} filtros={await searchParams}/>;}
