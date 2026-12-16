import { Modal, Flex } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import FilterContent from "./FilterContent";
export default function FilterModal({
  isFiltreModalOpen,
  onFiltreModalClose,
}: {
  isFiltreModalOpen: boolean;
  onFiltreModalClose: () => void;
}) {
  return (
    <Modal
      open={isFiltreModalOpen}
      // onCancel={onFiltreModalClose}
      footer={null}
      width="100vw"
      style={{
        top: 0,
        maxWidth: "100vw",
        paddingBottom: 0,
        paddingRight: 0,
      }}
      closable={false}
      styles={{
        body: {
          height: "calc(100vh - 55px)",
          overflowY: "auto",
          padding: 0,
        },
      }}
      title={
        <Flex
          align="center"
          // gap={12}
          style={{ width: "100vw", paddingBottom: 20 }}
          className="shadow-[0_4px_6px_-4px_rgba(0,0,0,0.25)]"
        >
          <ArrowLeftOutlined
            style={{ fontSize: 18, cursor: "pointer" }}
            onClick={onFiltreModalClose}
          />
          <span>Filters</span>
        </Flex>
      }
    >
      <div className="flex ">
        <div className="w-[100px]">
          <div className="whitespace-normal break-words py-3 px-2 bg-gray-200 text-gray-500 border-b border-gray-300 ">
            Sort by
          </div>
          <div className="whitespace-normal break-words py-3 px-2  bg-gray-200 text-gray-500 border-b border-gray-300">
            Make & Model
          </div>
          <div className="whitespace-normal break-words py-3 px-2  bg-gray-200 text-gray-500 border-b border-gray-300">
            Budget
          </div>
          <div className="whitespace-normal break-words py-3 px-2  bg-gray-200 text-gray-500 border-b border-gray-300">
            Monthly EMI
          </div>
        </div>
        <div className="px-2 w-full pt-4.5">
          <FilterContent />
        </div>
      </div>
    </Modal>
  );
}
