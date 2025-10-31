import { useState } from 'react';
import VerificationDisplay from '../VerificationDisplay';
import { Button } from '@/components/ui/button';

export default function VerificationDisplayExample() {
  const [open, setOpen] = useState(false);

  const successResult = {
    verified: true,
    proof: {
      txId: "ALGO-TX-1730457890123-abc123def456ghi789jkl012mno345pqr678stu901",
      timestamp: "2025-10-30T14:30:00Z",
      storedHash: "a3b5c8d9e1f2a7b4c6d8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1",
      computedHash: "a3b5c8d9e1f2a7b4c6d8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1",
      cid: "QmX5k8j9h2g1f0e9d8c7b6a5z4y3x2w1v0u9t8s7r6q5p4o3n2m1",
    },
  };

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Verification Result</Button>
      <VerificationDisplay
        open={open}
        onClose={() => setOpen(false)}
        result={successResult}
      />
    </div>
  );
}
