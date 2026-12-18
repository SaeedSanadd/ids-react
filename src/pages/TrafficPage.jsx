import { useMemo } from 'react';
import { LineChart } from '../components/charts';
import { DatasetError, DatasetLoading } from '../components/dataset';
import { Card, CardHead, GRID_CARDS, StatCard, Table, Td, Th, Tr } from '../components/ui';
import { useApp } from '../context/AppContext';
import { fmtNum, topCounts } from '../lib/utils';

export default function TrafficPage() {
  const { dataset: ds } = useApp();
  const stats = useMemo(() => ({
    bytes: ds.rows.reduce((s, r) => s + r.srcBytes + r.dstBytes, 0),
    top: topCounts(ds.protocols, 8)
  }), [ds]);

  if (ds.error) return <DatasetError error={ds.error} />;
  if (!ds.loaded) return <DatasetLoading />;

  const { bytes, top } = stats;
  return (
    <>
      <div className={GRID_CARDS}>
        <StatCard icon="activity" color="blue" label="Records" value={fmtNum(ds.total)} trend={null} trendLabel="CSV rows" />
        <StatCard icon="network" color="orange" label="Protocols" value={Object.keys(ds.protocols).length} trend={null} trendLabel="Unique protocols" />
        <StatCard icon="download" color="green" label="Total Bytes" value={fmtNum(bytes)} trend={null} trendLabel="Source + destination" />
        <StatCard icon="alert" color="red" label="Anomaly Share" value={(ds.anomaly / ds.total * 100).toFixed(1) + '%'} trend={null} trendLabel="Labeled anomalies" />
      </div>

      <Card className="mt-5">
        <CardHead title="Protocol Distribution" sub="Number of records per protocol" />
        <LineChart
          labels={top.map(x => x[0].toUpperCase())}
          series={[{ name: 'Records', color: '#1677F2', data: top.map(x => x[1]) }]}
        />
      </Card>

      <Card className="mt-5">
        <CardHead title="Top Protocols" />
        <Table>
          <thead><tr><Th>Protocol</Th><Th>Records</Th><Th>Share</Th></tr></thead>
          <tbody>
            {top.map(([k, v]) => (
              <Tr key={k}>
                <Td>{k.toUpperCase()}</Td>
                <Td>{fmtNum(v)}</Td>
                <Td>{(v / ds.total * 100).toFixed(1)}%</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </>
  );
}
