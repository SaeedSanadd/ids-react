import { useMemo } from 'react';
import { DonutChart, LineChart } from '../components/charts';
import { DatasetError, DatasetTable } from '../components/dataset';
import { Badge, Button, Card, CARD_HEAD, CARD_TITLE, CardHead, GRID_2, GRID_CARDS, StatCard, SvcRow } from '../components/ui';
import DatasetRecordModal from '../modals/DatasetRecordModal';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { cn, fmtNum, topCounts } from '../lib/utils';

export default function DashboardPage({ go }) {
  const { dataset: ds } = useApp();
  const { openModal } = useModal();

  const stats = useMemo(() => ({
    totalBytes: ds.rows.reduce((s, r) => s + r.srcBytes + r.dstBytes, 0),
    topProtocols: topCounts(ds.protocols, 5),
    topServices: topCounts(ds.services, 6)
  }), [ds]);

  if (ds.error) return <DatasetError error={ds.error} />;
  if (!ds.loaded) return <Card><h3>Loading dataset…</h3><p>Reading train.csv</p></Card>;

  const pct = (ds.anomaly / ds.total * 100).toFixed(1);
  const openRecord = r => openModal(<DatasetRecordModal record={r} />);

  return (
    <>
      <div className={GRID_CARDS}>
        <StatCard icon="activity" color="blue" label="Total Records" value={fmtNum(ds.total)} trend={null} trendLabel="CSV records" />
        <StatCard icon="shield" color="green" label="Normal Records" value={fmtNum(ds.normal)} trend={null} trendLabel="Dataset labels" />
        <StatCard icon="alert" color="red" label="Anomaly Records" value={fmtNum(ds.anomaly)} trend={null} trendLabel={`${pct}% of records`} />
        <StatCard icon="network" color="orange" label="Protocols" value={Object.keys(ds.protocols).length} trend={null} trendLabel="Unique protocols" />
      </div>

      <div className={cn(GRID_2, 'mt-5')}>
        <Card>
          <CardHead title="Normal vs Anomaly" sub="Actual labels from train.csv" />
          <DonutChart
            data={[
              { name: 'Normal', value: ds.normal, color: '#16A34A' },
              { name: 'Anomaly', value: ds.anomaly, color: '#E23B3B' }
            ]}
            centerValue={fmtNum(ds.total)}
            centerLabel="Records"
          />
        </Card>
        <Card>
          <CardHead title="Records by Protocol" sub="Top protocol categories" />
          <LineChart
            labels={stats.topProtocols.map(x => x[0].toUpperCase())}
            series={[{ name: 'Records', color: '#1677F2', data: stats.topProtocols.map(x => x[1]) }]}
          />
        </Card>
      </div>

      <div className={cn(GRID_2, 'mt-5')}>
        <Card>
          <CardHead title="Most Common Services" sub="Top 6 services" />
          {stats.topServices.map(([k, v]) => <SvcRow key={k} name={k} state={fmtNum(v)} />)}
        </Card>
        <Card>
          <div className={CARD_HEAD}>
            <div>
              <h3 className={CARD_TITLE}>Dataset Information</h3>
              <Badge color="green">Loaded</Badge>
            </div>
          </div>
          <p>File: <strong>train.csv</strong></p>
          <p className="mt-2">Total source + destination bytes: {fmtNum(stats.totalBytes)}</p>
          <p className="mt-2 text-[12px] text-txt-2">No IP addresses or event timestamps are available in this dataset.</p>
        </Card>
      </div>

      <Card className="mt-5">
        <CardHead title="Sample Records" sub="First rows from the actual CSV">
          <Button variant="outline" size="sm" onClick={() => go('alerts')}>View all records</Button>
        </CardHead>
        <DatasetTable rows={ds.rows.slice(0, 5)} onOpen={openRecord} />
      </Card>
    </>
  );
}
