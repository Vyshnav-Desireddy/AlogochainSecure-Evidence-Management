import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="p-8 space-y-4">
      <StatusBadge status="Verified" />
      <StatusBadge status="Pending" />
      <StatusBadge status="Transferred" />
      <StatusBadge status="Tampered" />
    </div>
  );
}
