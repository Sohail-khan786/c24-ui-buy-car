import { Card } from "antd";
import { CloseCircleOutlined } from "@ant-design/icons";

const Failure = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card>
        <div>
          <CloseCircleOutlined className="text-2xl text-red-600" />
        </div>
        <div className="mt-4 text-2xl font-semibold">
          Ooops! Something went wrong
        </div>
        <div className="text-gray-600 mt-2">
          Your payment failed. Please try again.
        </div>
      </Card>
    </div>
  );
};

export default Failure;
