import { Modal, Flex, Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import FilterContentOptions from "./FilterContentOptions";
import { useEffect, useState } from "react";
import { getFilters } from "../services/listing-service";
import type { FilterConfig } from "../types/api-response-types";
import FilterContent from "./FilterContent";
export default function FilterModal({
  isFiltreModalOpen,
  onFiltreModalClose,
  fetchCarList,
}: {
  isFiltreModalOpen: boolean;
  onFiltreModalClose: () => void;
  fetchCarList: (pageNumber: number, searchFilterPassed: string[]) => void;
}) {
  const [filterList, setFilterList] = useState<FilterConfig[]>([]);
  const [selectedFilter, setSelecetedFilter] = useState<object>({});
  const [selectedFilterOptionItemList, setSelectedFilterOptionItemList] =
    useState<[]>([]);
  console.log(
    "🚀 ~ FilterModal ~ selectedFilterOptionItemList:",
    selectedFilterOptionItemList,
  );

  const getFilterList = async () => {
    if (isFiltreModalOpen) {
      const payload = {
        path: "buy-used-cars-dubai",
        tenantId: "UAE_CAR_LISTING",
        searchFilter: [],
        userAction: "filterApplied",
      };
      const filterListRes = await getFilters(payload);
      const filterListCopy = [...filterListRes?.widgets];
      console.log("🚀 ~ getFilterList ~ filterListCopy:", filterListCopy);
      setFilterList(filterListCopy);
    }
  };

  const onFilterItemClick = (filterItem: object) => {
    const selectedFilterCopy = { ...filterItem };
    setSelecetedFilter(selectedFilterCopy);
  };

  const onCheckBoxSelect = (selectedOptionItem: object) => {
    console.log(
      "🚀 ~ onCheckBoxSelect ~ selectedOptionItem:",
      selectedOptionItem,
    );
    const filterKeyToAdd = `${selectedOptionItem?.filter?.key}:in:${selectedOptionItem?.filter?.value}`;

    let selectedFilterOptionItemListCopy = [...selectedFilterOptionItemList];

    if (selectedFilterOptionItemListCopy.includes(filterKeyToAdd)) {
      selectedFilterOptionItemListCopy =
        selectedFilterOptionItemListCopy.filter((selectedOption) => {
          return selectedOption !== filterKeyToAdd;
        });
      console.log(
        "🚀 ~ onCheckBoxSelect ~ selectedFilterOptionItemListCopy:",
        selectedFilterOptionItemListCopy,
      );
    } else {
      selectedFilterOptionItemListCopy = [
        ...selectedFilterOptionItemListCopy,
        filterKeyToAdd,
      ];
    }
    setSelectedFilterOptionItemList(selectedFilterOptionItemListCopy);
  };

  const displayContent = () => {
    if (selectedFilter?.viewType === "NESTED_CHECKBOX") {
      {
        return <FilterContent selectedFilter={selectedFilter} />;
      }
    } else if (selectedFilter?.viewType === "CHECKED") {
      return (
        <FilterContentOptions
          selectedFilter={selectedFilter}
          onCheckBoxSelect={onCheckBoxSelect}
        />
      );
    } else {
      return <div>Left to implement</div>;
    }
  };

  const payloadTransformLogic = () => {
    let groupOfElementOfSameType = {};
    let payLoadToPass: string[] = [];

    selectedFilterOptionItemList.forEach((selectedOptionItem) => {
      const elementAfterSplitting = (selectedOptionItem || "")?.split(":");
      console.log("🚀 ~ elementAfterSplitting:", elementAfterSplitting);
      const FilterKey = elementAfterSplitting[0];
      const FilterValue = elementAfterSplitting[2];
      if (!groupOfElementOfSameType[FilterKey]) {
        groupOfElementOfSameType = {
          ...groupOfElementOfSameType,
          [FilterKey]: [FilterValue],
        };
      } else {
        const prevValueList = groupOfElementOfSameType[FilterKey];
        const updatedValueList = [...prevValueList, FilterValue];
        groupOfElementOfSameType = {
          ...groupOfElementOfSameType,
          [FilterKey]: updatedValueList,
        };
      }

      const filtreTypeList = Object.keys(groupOfElementOfSameType);

      payLoadToPass = filtreTypeList.map((filterType) => {
        return `${filterType}:in:${groupOfElementOfSameType[filterType].join(",")}`;
      });
      console.log("🚀 ~ payloadTransformLogic ~ payLoadToPass:", payLoadToPass);
    });
    return payLoadToPass;
  };

  const onApplyFilterClick = () => {
    const searchFilters = payloadTransformLogic();
    // console.log(
    //   "🚀 ~ onApplyFilterClick ~ payloadTransformLogic:",
    //   payloadTransformLogic(),
    // );
    // console.log("🚀 ~ onApplyFilterClick ~ searchFilters:", searchFilters);
    fetchCarList(1, searchFilters);
    onFiltreModalClose();
  };

  useEffect(() => {
    getFilterList();
  }, [isFiltreModalOpen]);

  // useEffect(() => {
  //   payloadTransformLogic();
  // }, [selectedFilterOptionItemList]);

  return (
    <Modal
      open={isFiltreModalOpen}
      // onCancel={onFiltreModalClose}
      footer={[
        <div className="flex justify-between items-center">
          <div>111 cars</div>
          <Button
            key="submit"
            type="primary"
            className="p-4 w-[50%] "
            onClick={() => {
              onApplyFilterClick();
            }}
          >
            Apply filter
          </Button>
        </div>,
      ]}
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
          height: "calc(100vh - 180px)",
          overflowY: "auto",
          padding: 0,
        },
        footer: {
          boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.08)",
          flexShrink: 0,
          padding: "12px",
          height: "70px",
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
          {filterList.map((filterItem: object) => {
            return (
              <div
                className="whitespace-normal break-words py-3 px-2 bg-gray-50 text-gray-500 border-b border-gray-100 "
                onClick={() => {
                  onFilterItemClick(filterItem);
                }}
              >
                {filterItem?.title}
              </div>
            );
          })}
        </div>

        <div className="px-2 w-full pt-4.5">{displayContent()}</div>
      </div>
    </Modal>
  );
}
