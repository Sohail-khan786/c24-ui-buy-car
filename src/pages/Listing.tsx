import { Table, Button, Space, Tag } from "antd";
import { Link } from "react-router-dom";
import type { TableColumnsType } from "antd";
import CustomSearch from "../components/CustomSearch";
import CarCard from "../components/CarCardV2";
import FilterChip from "../components/FilterChip";
import SearchCarModal from "../components/SearchCarModal";
import {
  FilterOutlined,
  SortDescendingOutlined,
  CarOutlined,
  DollarOutlined,
  BankOutlined,
} from "@ant-design/icons";
import { createRazorPayOrder } from "../services/razorPay-service.js";
import { useEffect, useState, useRef } from "react";
import { getCarList } from "../services/listing-service.ts";
import type { CarCardType } from "../types/api-response-types.ts";
import FilterModal from "../components/FilterModal.tsx";

const Listing = () => {
  const [carList, setCarList] = useState<CarCardType[]>([]);
  // console.log("🚀 ~ Listing ~ carList:", carList);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isFiltreModalOpen, setIsFiltreModalOpen] = useState<boolean>(false);
  const [hasMoreCars, setHasMoreCars] = useState<boolean>(true);
  const [appliedSearchFilters, setAppliedSearchFilters] = useState<string[]>(
    [],
  );

  const observerRef = useRef<IntersectionObserver | null>(null);
  const filterList = [
    {
      icon: <FilterOutlined />,
      label: "Filters",
      key: "filters",
    },
    {
      icon: <SortDescendingOutlined />,
      label: "Sort By",
      key: "sortBy",
    },
    {
      icon: <CarOutlined />,
      label: "Make & Model",
      key: "filters",
    },
    {
      icon: <DollarOutlined />,
      label: "Budget",
      key: "filters",
    },
    {
      icon: <BankOutlined />,
      label: "Monthly EMI",
      key: "filters",
    },
  ];

  const payloadTransformLogicOnFilters = (filterList: string[]) => {
    let groupOfElementOfSameType = {};
    let payLoadToPass: string[] = [];

    filterList.forEach((selectedOptionItem) => {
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

  const fetchCarList = async (
    pageNumber: number,
    searchFilterPassed: string[],
  ) => {
    console.log("🚀 ~ fetchCarList ~ searchFilterPassed:", searchFilterPassed);
    const payload = {
      path: "buy-used-cars-dubai",
      tenantId: "UAE_CAR_LISTING",
      searchFilter: payloadTransformLogicOnFilters(searchFilterPassed),
      cityId: "undefined",
      sort: "bestmatch",
      size: 20,
      page: {
        currentPage: pageNumber,
        carListOffset: 0,
        size: 20,
        sort: "bestmatch",
        searchAfter: [4, 0, 1.4997999668121338, 1701320485134, "9713507862"],
      },
    };
    const carListResponse = await getCarList(payload);
    if (carListResponse.length === 0) {
      setHasMoreCars(false);
      return;
    }
    let carListCopy = [];
    if (pageNumber === 1) {
      carListCopy = [...carListResponse];
      // console.log("🚀 ~ fetchCarList ~ carListCopy:", carListCopy);
    } else {
      carListCopy = [...carList, ...carListResponse];
      // console.log("🚀 ~ fetchCarList ~ carListCopy:", carListCopy);
    }
    setCarList(carListCopy || []);
    setHasMoreCars(true);
    setCurrentPage(pageNumber);
    setAppliedSearchFilters(searchFilterPassed);
  };

  const lastElementRef = (node: HTMLDivElement | null) => {
    // console.log("🚀 ~ lastElementRef ~ node:", node);
    // console.log("🚀 observerRef.current", observerRef.current);

    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    observerRef.current = new IntersectionObserver(
      (entries) => {
        // console.log("🚀 ~ lastElementRef ~ entries:", entries);
        if (entries[0].isIntersecting && hasMoreCars) {
          // console.log("🚀 ~ Last element is visible!");
          fetchCarList(currentPage + 1, appliedSearchFilters);
        }
      },
      {
        threshold: 0.2,
      },
    );

    if (node) {
      observerRef.current.observe(node);
    }
  };

  const onInputChange = (searchTextCopy: string) => {
    // console.log("🚀 ~ onInputChange ~ searchTextCopy:", searchTextCopy);
    setSearchText(searchTextCopy);
  };

  const onSearchInputClick = () => {
    setIsSearchModalOpen(true);
  };

  const onSearchModalClose = () => {
    setIsSearchModalOpen(false);
  };

  const onFiltreModalClose = () => {
    setIsFiltreModalOpen(false);
  };

  const onFilterChipClick = () => {
    console.log(
      "🚀 ~ onFilterChipClick ~ onFilterChipClick:",
      onFilterChipClick,
    );
    setIsFiltreModalOpen(true);
  };

  useEffect(() => {
    fetchCarList(currentPage, []);
  }, []);

  return (
    <div className=" bg-white min-h-screen ">
      <div className="py-3 px-3 !bg-[#4736fe]">
        <CustomSearch
          onInputChange={onInputChange}
          onSearchInputClick={onSearchInputClick}
          value={""}
        />
      </div>
      <div className=" w-full h-full">
        <SearchCarModal
          isSearchModalOpen={isSearchModalOpen}
          onSearchModalClose={onSearchModalClose}
          fetchCarList={fetchCarList}
        />
      </div>
      <div className=" w-full h-full">
        <FilterModal
          isFiltreModalOpen={isFiltreModalOpen}
          onFiltreModalClose={onFiltreModalClose}
          fetchCarList={fetchCarList}
          appliedSearchFilters={appliedSearchFilters}
        />
      </div>
      <div className=" !bg-[#4736fe]">
        <img
          src="https://c24-media-service.c24.tech/production/prod/c24-assembly-service/uae/national_day_sale_uae/Top%20Banner%20-%20CLP%20-%20mweb.png?width=2400&format=auto&quality=75"
          alt="Banner"
          className="w-full aspect-[254/100] bg-cover bg-center bg-no-repeat "
        />
      </div>
      <div className="py-4 px-3 flex gap-2.5 overflow-x-auto scrollbar-hide">
        {filterList.map((filterItem) => {
          return (
            <FilterChip
              filterItem={filterItem}
              onFilterChipClick={onFilterChipClick}
            />
          );
        })}
      </div>
      <div className="py-4 px-3 ">
        <h1 className="text-l font-semibold">
          114 Used Cars in Dubai --------------
        </h1>
        <div className="flex gap-2">
          <div className="text-sm truncate">
            Dubai used car market offers a wide range of brands, models, body
            types, and price points to its buyers, but finding a reliable
            dealership/seller is an enormous task. With Cars24, you can browse
            and buy used cars in Dubai from home, finance, and purchase entirely
            online, with home delivery or hub collection available for eligible
            orders. From shortlisting the right second hand cars in Dubai to
            post-sale warranty, our team will assist you at every step to buy
            second hand cars in Dubai.
          </div>
          <button className="text-blue-500 text-nowrap">... Read More</button>
        </div>
      </div>

      <div className="py-4 px-3 flex gap-2.5 flex-col">
        {carList.map((carItem, index) => (
          <div ref={index === carList.length - 1 ? lastElementRef : null}>
            <CarCard key={carItem.id} carItem={carItem} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listing;
