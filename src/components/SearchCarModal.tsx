import { RightOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import CustomSearch from "./CustomSearch";
import { useEffect, useRef, useState } from "react";
import { getSearchListSuggestion } from "../services/listing-service";
export default function SearchCarModal({
  isSearchModalOpen,
  onSearchModalClose,
}: {
  isSearchModalOpen: boolean;
  onSearchModalClose: () => void;
}) {
  const [carSuggestionList, setCarSuggestionList] = useState([]);
  console.log("🚀 ~ SearchCarModal ~ carSuggestionList:", carSuggestionList);
  const timerId = useRef();
  const getSearhedCarSuggestion = async (searchText: string) => {
    const carSuggestionList = await getSearchListSuggestion(searchText);
    // console.log("🚀 ~ carSuggestionList:", carSuggestionList);
    setCarSuggestionList(carSuggestionList);
  };

  const onInputChange = (searchText: string) => {
    clearTimeout(timerId.current);
    timerId.current = setTimeout(() => {
      console.log("🚀 ~ onInputChange ~ onInputChange:", searchText);
      getSearhedCarSuggestion(searchText);
    }, 2000);
  };

  //   useEffect(() => {
  //     if (isSearchModalOpen) getSearhedCarSuggestion();
  //   }, [isSearchModalOpen]);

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
      <div className="bg-white p-2 h-full ">
        <div className="py-4">
          <CustomSearch onInputChange={onInputChange} />
        </div>
        <div className="text-gray-500 text-sm">Showing results for : </div>
        <div>
          {carSuggestionList.slice(0, 10)?.map((suggestionItem) => {
            return (
              <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
                <div>{suggestionItem?.displayTitle}</div>
                <div>
                  <RightOutlined />
                </div>
              </div>
            );
          })}

          {/* <div className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]">
            <div>toyota petrol</div>
            <div>
              <RightOutlined />
            </div>
          </div> */}
        </div>
      </div>
    </Modal>
  );
}
