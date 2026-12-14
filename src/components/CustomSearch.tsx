import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import WishListComponent from "./WishListCompont";

export default function CustomSearch({
  onInputChange,
  onSearchInputClick,
}: {
  onInputChange: (searchText: string) => void;
  onSearchInputClick: () => void;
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
      />
      {/* <WishListComponent /> */}
    </div>
  );
}
