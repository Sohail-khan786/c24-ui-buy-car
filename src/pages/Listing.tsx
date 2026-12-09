import { Table, Button, Space, Tag } from "antd";
import { Link } from "react-router-dom";
import type { TableColumnsType } from "antd";
import CustomSearch from "../components/CustomSearch";
import CarCard from "../components/CarCard";
import FilterChip from "../components/FilterChip";
import {
  FilterOutlined,
  SortDescendingOutlined,
  CarOutlined,
  DollarOutlined,
  BankOutlined,
} from "@ant-design/icons";

interface DataType {
  key: string;
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  status: string;
}

const Listing = () => {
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

  return (
    <div className=" bg-white min-h-screen">
      <div className="py-3 px-3 !bg-[#4736fe]">
        <CustomSearch />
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
          return <FilterChip filterItem={filterItem} />;
        })}
      </div>
      <div className="py-4 px-3 flex gap-2.5">
        <CarCard />
      </div>
    </div>
  );
};

export default Listing;
