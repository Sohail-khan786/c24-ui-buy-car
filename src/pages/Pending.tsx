import { Card } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const Pending = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card>
        <div>
          <LoadingOutlined className="text-2xl text-amber-600" />
        </div>
        <div className="mt-4 text-2xl font-semibold">
          Transaction is processing!
        </div>
        <div className="text-gray-600 mt-2">
          Your payment is being processed. Please wait.
        </div>
      </Card>
    </div>
  );
};

export default Pending;
