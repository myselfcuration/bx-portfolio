import { useState } from 'react';
import { Button } from './Button';

export function CopyButton({ label, value, confirmation }: {
  label: string;
  value: string;
  confirmation: string;
}) {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(confirmation);
    } catch {
      setStatus('복사할 수 없습니다. 화면에 표시된 주소를 직접 복사해 주세요.');
    }
  }

  return (
    <div className="copy-action">
      <Button onClick={copy} lang="en">{label}</Button>
      <span className="copy-status" role="status">{status}</span>
    </div>
  );
}
