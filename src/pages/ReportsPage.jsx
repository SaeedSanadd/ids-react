import { DatasetError, DatasetLoading } from '../components/dataset';
import { Button, Card, CardHead, ModalFoot, RepSum } from '../components/ui';
import { useApp } from '../context/AppContext';
import { downloadCSV, fmtNum } from '../lib/utils';

export default function ReportsPage() {
  const { dataset: ds } = useApp();

  if (ds.error) return <DatasetError error={ds.error} />;
  if (!ds.loaded) return <DatasetLoading />;

  const exportCSV = () => {
    const head = ['record', 'protocol_type', 'service', 'flag', 'src_bytes', 'dst_bytes', 'duration', 'class'];
    const lines = [head, ...ds.rows.map(r => [r.id, r.protocol, r.service, r.flag, r.srcBytes, r.dstBytes, r.duration, r.rawClass])];
    const csv = lines.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    downloadCSV(csv, 'ids-dataset-export.csv');
  };

  return (
    <Card>
      <CardHead title="Dataset Summary" sub="No time range is available because the source has no timestamp column." />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <RepSum label="Total records" value={fmtNum(ds.total)} />
        <RepSum label="Normal" value={fmtNum(ds.normal)} />
        <RepSum label="Anomaly" value={fmtNum(ds.anomaly)} />
        <RepSum label="Protocols" value={Object.keys(ds.protocols).length} />
      </div>
      <ModalFoot start>
        <Button icon="download" onClick={exportCSV}>Export dataset CSV</Button>
      </ModalFoot>
    </Card>
  );
}
