import { DownOutlined } from "@ant-design/icons";
export default function FilterChip({
  filterItem,
  onFilterChipClick,
}: {
  filterItem: { icon: React.ReactNode; label: string; key: string };
  onFilterChipClick: () => void;
}) {
  const { key, label, icon } = filterItem || {};

  return (
    <div
      className="flex gap-2 p-1 border border-gray-200 w-fit rounded-2xl"
      onClick={onFilterChipClick}
    >
      <div>{icon}</div>
      <div className="whitespace-nowrap">{label}</div>
      <div className="">
        <DownOutlined />
      </div>
    </div>
  );
}
