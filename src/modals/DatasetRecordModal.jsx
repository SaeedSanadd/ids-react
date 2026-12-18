import { Badge, DescBox, Detail, DETAIL_GRID, ModalHead } from '../components/ui';
import { useModal } from '../context/ModalContext';
import { fmtNum } from '../lib/utils';

export default function DatasetRecordModal({ record: r }) {
  const { closeModal } = useModal();
  return (
    <>
      <ModalHead title={`Dataset record #${r.id}`} sub={`NSL-KDD training data · ${r.type}`} onClose={closeModal} />
      <div className={DETAIL_GRID}>
        <Detail label="Class"><Badge color={r.type === 'Anomaly' ? 'red' : 'green'}>{r.type}</Badge></Detail>
        <Detail label="Protocol">{r.protocol.toUpperCase()}</Detail>
        <Detail label="Service">{r.service}</Detail>
        <Detail label="Flag">{r.flag}</Detail>
        <Detail label="Source bytes">{fmtNum(r.srcBytes)}</Detail>
        <Detail label="Destination bytes">{fmtNum(r.dstBytes)}</Detail>
        <Detail label="Duration">{r.duration} seconds</Detail>
        <div className="col-span-full">
          <DescBox>
            The CSV contains no IP addresses or timestamps. This is a historical labeled connection record, not a live network event.
          </DescBox>
        </div>
      </div>
    </>
  );
}
