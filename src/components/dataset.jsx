import { Badge, Card, EmptyRow, Table, Td, Th, Tr } from './ui';
import { fmtNum } from '../lib/utils';

const HEAD = ['Record', 'Protocol', 'Service', 'Source Bytes', 'Destination Bytes', 'Class'];

export function DatasetTable({ rows, onOpen }) {
  return (
    <Table>
      <thead><tr>{HEAD.map(h => <Th key={h}>{h}</Th>)}</tr></thead>
      <tbody>
        {rows.length ? rows.map(r => (
          <Tr key={r.id} onClick={() => onOpen(r)}>
            <Td>{r.id}</Td>
            <Td>{r.protocol.toUpperCase()}</Td>
            <Td>{r.service}</Td>
            <Td>{fmtNum(r.srcBytes)}</Td>
            <Td>{fmtNum(r.dstBytes)}</Td>
            <Td><Badge color={r.type === 'Anomaly' ? 'red' : 'green'}>{r.type}</Badge></Td>
          </Tr>
        )) : (
          <EmptyRow colSpan={6}>No records match your filters.</EmptyRow>
        )}
      </tbody>
    </Table>
  );
}

export function DatasetError({ error }) {
  return (
    <Card>
      <h3>Dataset could not be loaded</h3>
      <p>Put <strong>train.csv</strong> inside the <strong>public</strong> folder, then start the project using <strong>npm run dev</strong>.</p>
      <p>{error}</p>
    </Card>
  );
}

export function DatasetLoading() {
  return <Card>Loading dataset…</Card>;
}
