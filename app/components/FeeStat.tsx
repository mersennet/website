'use client';

import { useEffect, useState } from 'react';
import styles from '../page.module.css';
import { LINKS } from '../site';

const FEES_URL = 'https://trade.mersennet.com/api/v1/stats/fees';
const FLOOR_MRSN = 0.000021; // a 21,000-gas transfer at the 1 gwei floor

export function FeeStat() {
  const [fee, setFee] = useState(FLOOR_MRSN);
  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch(FEES_URL)
        .then((r) => r.json())
        .then((f) => {
          const t = f.actions?.find((a: { key: string }) => a.key === 'transfer');
          if (alive && t) setFee(t.mrsn);
        })
        .catch(() => {});
    load();
    const id = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);
  return (
    <a
      className={styles.stat}
      href={`${LINKS.networkInfo}#network-fees`}
      target="_blank"
      rel="noopener noreferrer"
      title="The network fee of a plain transfer, read from the testnet. Test MRSN has no value, so there is no dollar figure."
    >
      <div className={styles.statNum}>{String(+fee.toPrecision(2))}</div>
      <div className={styles.statLabel}>MRSN per transfer</div>
    </a>
  );
}
