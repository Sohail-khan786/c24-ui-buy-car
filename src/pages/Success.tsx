import { Card } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";

const Success = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <Card>
        <div>
          <CheckCircleOutlined className="text-2xl text-green-700" />
        </div>
        <div className="mt-4 text-2xl font-semibold">
          Payment Successful!
        </div>
        <div className="text-gray-600 mt-2">
          Your payment has been processed successfully. Thank you for your
          purchase!
        </div>
      </Card>
    </div>
  );
};

export default Success;
