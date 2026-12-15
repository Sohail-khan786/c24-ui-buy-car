import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import WishListComponent from "./WishListCompont";

export default function CustomSearch({
  onInputChange,
  onSearchInputClick,
  value,
}: {
  onInputChange: (searchText: string) => void;
  onSearchInputClick: () => void;
  value: string;
}) {
  return (
    <div className="mb-2 flex justify-between items-center gap-4">
      <Input
        placeholder="Search cars..."
        prefix={<SearchOutlined />}
        onChange={(e) => {
          onInputChange(e.target.value);
        }}
        onClick={onSearchInputClick}
        value={value}
      />
      {/* <WishListComponent /> */}
    </div>
  );
}
