import { apiUrl } from '../../api';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && (!host || new URL(origin).host !== host)) {
    return Response.json({message:'Origen inválido.'},{status:403});
  }
  const reader=request.body?.getReader();
  if (!reader) return Response.json({message:'La solicitud está vacía.'},{status:400});
  const decoder=new TextDecoder();
  let bytes=0;
  let body='';
  for (;;) {
    const {done,value}=await reader.read();
    if(done) break;
    bytes+=value.byteLength;
    if(bytes>16_384) { await reader.cancel(); return Response.json({message:'La solicitud supera el tamaño permitido.'},{status:413}); }
    body+=decoder.decode(value,{stream:true});
  }
  body+=decoder.decode();
  try {
    const response=await fetch(apiUrl('/solicitudes'),{
      method:'POST',body,signal:AbortSignal.timeout(8_000),
      headers:{'content-type':'application/json','idempotency-key':request.headers.get('idempotency-key')||''},
    });
    return new Response(await response.text(),{status:response.status,headers:{'content-type':'application/json','cache-control':'no-store'}});
  } catch {
    return Response.json({message:'El formulario no está disponible. Intenta nuevamente o contacta por correo.'},{status:503});
  }
}
