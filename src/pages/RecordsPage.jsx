import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import { DatasetError, DatasetLoading, DatasetTable } from '../components/dataset';
import { Badge, Button, Card, CardHead, SELECT } from '../components/ui';
import DatasetRecordModal from '../modals/DatasetRecordModal';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { cn, fmtNum } from '../lib/utils';

const PAGE_SIZE = 8;

export default function RecordsPage() {
  const { dataset: ds } = useApp();
  const { openModal } = useModal();
  const [q, setQ] = useState('');
  const [cls, setCls] = useState('');
  const [proto, setProto] = useState('');
  const [svc, setSvc] = useState('');
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return ds.rows.filter(r =>
      (!needle || `${r.protocol} ${r.service} ${r.flag} ${r.srcBytes} ${r.dstBytes}`.toLowerCase().includes(needle)) &&
      (!cls || r.type === cls) && (!proto || r.protocol === proto) && (!svc || r.service === svc));
  }, [ds, q, cls, proto, svc]);

  if (ds.error) return <DatasetError error={ds.error} />;
  if (!ds.loaded) return <DatasetLoading />;

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const filter = setter => e => { setter(e.target.value); setPage(1); };
  const clear = () => { setQ(''); setCls(''); setProto(''); setSvc(''); setPage(1); };

  const pageButtons = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - current) <= 1) pageButtons.push(p);
  }

  return (
    <Card>
      <CardHead title="Training Dataset Records" sub={`${fmtNum(ds.total)} rows · no IP or timestamp fields in source`}>
        <Badge color="blue">{`${fmtNum(rows.length)} records`}</Badge>
      </CardHead>

      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <div className="relative max-w-[320px] min-w-[190px] flex-1 mobile:max-w-none">
          <span className="absolute top-1/2 left-[11px] -translate-y-1/2 text-txt-3"><Icon name="search" className="size-[15px]" /></span>
          <input
            className="w-full rounded-[11px] border-[1.5px] border-line bg-white py-[9.5px] pr-3 pl-9 text-[13.5px] transition-all duration-180 focus:border-blue focus:shadow-focus focus:outline-none"
            placeholder="Search protocol, service, flag…"
            value={q}
            onChange={filter(setQ)}
          />
        </div>
        <select className={SELECT} value={cls} onChange={filter(setCls)}>
          <option value="">All Classes</option>
          <option value="Normal">Normal</option>
          <option value="Anomaly">Anomaly</option>
        </select>
        <select className={SELECT} value={proto} onChange={filter(setProto)}>
          <option value="">All Protocols</option>
          {Object.keys(ds.protocols).sort().map(x => <option key={x} value={x}>{x.toUpperCase()}</option>)}
        </select>
        <select className={SELECT} value={svc} onChange={filter(setSvc)}>
          <option value="">All Services</option>
          {Object.keys(ds.services).sort().map(x => <option key={x} value={x}>{x}</option>)}
        </select>
        <Button variant="ghost" size="sm" icon="x" onClick={clear}>Clear</Button>
      </div>

      <DatasetTable rows={rows.slice(start, start + PAGE_SIZE)} onOpen={r => openModal(<DatasetRecordModal record={r} />)} />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[12.5px] text-txt-2">
          Showing {rows.length ? start + 1 : 0}–{Math.min(start + PAGE_SIZE, rows.length)} of {fmtNum(rows.length)}
        </span>
        <div className="flex gap-1.5">
          {pageButtons.map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={cn(
                'h-[34px] min-w-[34px] rounded-[10px] border-[1.5px] px-2.5 text-[13px] font-semibold transition-all duration-150',
                p === current
                  ? 'border-blue bg-blue text-white'
                  : 'border-line bg-white text-txt-2 hover:border-blue hover:text-blue'
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
