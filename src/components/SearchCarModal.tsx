import { RightOutlined } from "@ant-design/icons";
import { Modal } from "antd";
export default function SearchCarModal({
  isSearchModalOpen,
  onSearchModalClose,
}: {
  isSearchModalOpen: boolean;
  onSearchModalClose: () => void;
}) {
  return (
    <Modal
      open={isSearchModalOpen}
      onCancel={onSearchModalClose}
      footer={null}
      width="100vw"
      style={{
        top: 0,
        maxWidth: "100vw",
        paddingBottom: 0,
      }}
      styles={{
        body: {
          height: "calc(100vh - 55px)",
          overflowY: "auto",
        },
      }}
    >
      <div className="bg-white p-4 h-full ">
        <div className="text-gray-500 text-sm">Showing results for : </div>
        <div>
          <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
            <div>toyota</div>
            <div>
              <RightOutlined />
            </div>
          </div>
          <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
            <div>toyota petrol</div>
            <div>
              <RightOutlined />
            </div>
          </div>
          <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
            <div>toyota suv</div>
            <div>
              <RightOutlined />
            </div>
          </div>
          <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
            <div>toyota automatic</div>
            <div>
              <RightOutlined />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
