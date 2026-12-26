import type {ReactNode} from "react";

type Service = {
  maintenance: boolean;
  announcement: string;
  info?: string;
  list?: {kind: string; name: string}[];
};

export default async function ZindexService({children}: {children: ReactNode}) {
  const url = process.env.ZINDEX_ADMIN_URL;
  const id = process.env.ZINDEX_SERVICE_ID;
  if (!url || !id) return <>{children}</>;
  let config: Service;
  try {
    const response = await fetch(new URL('/public/' + encodeURIComponent(id), url), {
      cache: 'no-store', signal: AbortSignal.timeout(3000)
    });
    if (!response.ok) return <>{children}</>;
    config = await response.json();
  } catch { return <>{children}</>; }
  if (config.maintenance) return <main style={{padding:'12vh 8vw'}}>
    <h1>Scheduled maintenance</h1><p>{config.announcement || 'Please check back soon.'}</p>
  </main>;
  return <>
    {config.announcement && <aside style={{padding:'12px 5%',background:'#c4ffac',color:'#101510',textAlign:'center'}}>{config.announcement}</aside>}
    {children}
    {config.info && <p style={{padding:'24px 6%'}}>{config.info}</p>}
    {['Works','Clients'].map(kind => {
      const items = config.list?.filter(item=>item.kind===kind);
      return items?.length ? <section key={kind} style={{padding:'24px 6%'}}><h2>{kind}</h2>
        <ul>{items.map((item,i)=><li key={i}>{item.name}</li>)}</ul></section> : null;
    })}
  </>;
}
