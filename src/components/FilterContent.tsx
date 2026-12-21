import { Checkbox } from "antd";
import CustomSearch from "./CustomSearch";
import { DownCircleFilled, UpCircleFilled } from "@ant-design/icons";
import { useState } from "react";

export default function FilterContent({
  selectedFilter,
}: {
  selectedFilter: object;
}) {
  const [selectedFilterIndexList, setSelectedFilterIndexList] = useState<
    number[]
  >([]);

  const onExpandMore = (index: number) => {
    const selectedFilterIndexListcopy = [...selectedFilterIndexList];
    selectedFilterIndexListcopy.push(index);
    setSelectedFilterIndexList(selectedFilterIndexListcopy);
  };

  const onExpandLess = (index: number) => {
    console.log("🚀 ~ onExpandLess ~ index:", index);
    console.log(
      "🚀 ~ onExpandLess ~ selectedFilterIndexList:",
      selectedFilterIndexList,
    );
    const selectedFilterIndexListcopy = [...selectedFilterIndexList].filter(
      (filterIndex) => {
        return filterIndex !== index;
      },
    );
    console.log(
      "🚀 ~ onExpandLess ~ selectedFilterIndexListcopy:",
      selectedFilterIndexListcopy,
    );
    setSelectedFilterIndexList(selectedFilterIndexListcopy);
  };

  // const onOptionItemClicked = (index: number) => {
  //   const selectedFilterIndexListcopy = [...selectedFilterIndexList];
  //   selectedFilterIndexListcopy.push(index);
  //   setSelectedFilterIndexList(selectedFilterIndexListcopy);

  // };
  return (
    <div>
      <div className="w-full">
        <CustomSearch
          onInputChange={() => {}}
          onSearchInputClick={() => {}}
          value={""}
        />
      </div>
      <div className="text-l font-semibold">{selectedFilter?.subtitle}</div>
      {(selectedFilter?.options).map((optionItem: object, index: number) => {
        const isCurrentFilterOpened = selectedFilterIndexList.includes(index);

        return (
          <div
            className={`border border-gray-300 p-2 rounded-xl ${isCurrentFilterOpened ? "bg-violet-100" : ""} mb-2`}
            onClick={() => {
              onOptionItemClicked(index);
            }}
          >
            <div
              className={`py-2 ${
                isCurrentFilterOpened
                  ? "border-b border-dotted border-gray-400"
                  : ""
              }`}
            >
              <div className="flex justify-between">
                <Checkbox>
                  {optionItem?.display}
                  <span className="text-gray-400 text-[12px] mr-2">
                    ({optionItem?.count})
                  </span>
                </Checkbox>
                <div className="text-xl text-violet-300">
                  {!isCurrentFilterOpened && (
                    <DownCircleFilled
                      onClick={() => {
                        onExpandMore(index);
                      }}
                    />
                  )}
                  {isCurrentFilterOpened && (
                    <UpCircleFilled
                      onClick={() => {
                        onExpandLess(index);
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {isCurrentFilterOpened && (
              <div className="py-2">
                {(optionItem?.children || []).map((childrenItem: object) => {
                  return (
                    <div className="flex justify-between">
                      <Checkbox>
                        {childrenItem?.display || ""}
                        <span className="text-gray-400 text-[12px] mr-2">
                          (20)
                        </span>
                      </Checkbox>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
