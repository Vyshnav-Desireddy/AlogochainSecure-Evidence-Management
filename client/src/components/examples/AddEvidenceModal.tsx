import { useState } from 'react';
import AddEvidenceModal from '../AddEvidenceModal';
import { Button } from '@/components/ui/button';

export default function AddEvidenceModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <AddEvidenceModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(data) => console.log('Evidence submitted:', data)}
      />
    </div>
  );
}
