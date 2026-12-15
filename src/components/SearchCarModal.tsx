import { RightOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import CustomSearch from "./CustomSearch";
import { useEffect, useRef, useState } from "react";
import { getSearchListSuggestion } from "../services/listing-service";
import type { CarSearchSuggestionItem } from "../types/api-response-types";
export default function SearchCarModal({
  isSearchModalOpen,
  onSearchModalClose,
  fetchCarList,
}: {
  isSearchModalOpen: boolean;
  onSearchModalClose: () => void;
  fetchCarList: (pageNumber: number, searchFilterPassed: string[]) => void;
}) {
  const [carSuggestionList, setCarSuggestionList] = useState<
    CarSearchSuggestionItem[]
  >([]);
  const [searchText, setSearchText] = useState<string>("");
  const timerId = useRef();
  const getSearhedCarSuggestion = async (searchText: string) => {
    const carSuggestionList = await getSearchListSuggestion(searchText);
    setCarSuggestionList(carSuggestionList);
  };

  const onInputChange = (searchTextPassed: string) => {
    setSearchText(searchTextPassed);
    clearTimeout(timerId.current);
    timerId.current = setTimeout(() => {
      getSearhedCarSuggestion(searchTextPassed);
    }, 2000);
  };

  const onSuggestionItemClick = (suggestionItem: CarSearchSuggestionItem) => {
    console.log(
      "🚀 ~ onSuggestionItemClick ~ onSuggestionItemClick:",
      suggestionItem?.query[0],
    );
    fetchCarList(1, suggestionItem?.query);
    onSearchModalClose();
    setSearchText("");
    setCarSuggestionList([]);
  };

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
          <CustomSearch onInputChange={onInputChange} value={searchText} />
        </div>
        <div className="text-gray-500 text-sm">
          Showing results for : {searchText}
        </div>
        <div>
          {carSuggestionList.slice(0, 10)?.map((suggestionItem) => {
            return (
              <div
                className="flex justify-between items-center px-2 py-3 border-b border-gray-300 h-[56px]"
                onClick={() => {
                  onSuggestionItemClick(suggestionItem);
                }}
              >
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
