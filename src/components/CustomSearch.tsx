import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import WishListComponent from "./WishListCompont";

export default function CustomSearch() {
  return (
    <div className="mb-2 flex justify-between items-center gap-4">
      <Input placeholder="Search cars..." prefix={<SearchOutlined />} />
      <WishListComponent />
    </div>
  );
}
