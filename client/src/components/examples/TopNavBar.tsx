import TopNavBar from '../TopNavBar';

export default function TopNavBarExample() {
  return (
    <TopNavBar
      currentRole="Officer"
      onRoleChange={(role) => console.log('Role changed to:', role)}
      onAddEvidence={() => console.log('Add evidence clicked')}
    />
  );
}
