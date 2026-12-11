import { HeartOutlined } from "@ant-design/icons";
import type { CarCardType } from "../types/api-response-types";

export default function CarCard({ carItem }: { carItem: CarCardType }) {
  return (
    <div className="flex  border border-gray-200  rounded-lg  h-[188px] w-[100%] relative">
      <div className="w-fit bg-amber-300 truncate absolute top-0 left-0 px-2 rounded-tl-lg">
        Car tagv2
      </div>
      <div className="w-[140px] border-r border-gray-200 px-1.5 flex flex-col justify-between ">
        <div className="h-[150px] flex justify-center items-center">
          <div>Car Image</div>
        </div>
        <div>Car type</div>
      </div>
      <div className="px-3 py-2 w-full">
        <div className="flex justify-between w-full">
          <div>2016 MINI COOPER</div>
          <div>
            <HeartOutlined />
          </div>
        </div>
        <div className="mt-2 text-gray-500">semi loaded</div>
        <div className="mt-2 text-gray-500">
          <div className="bg-gray-200 text-gray-500 py-1 px-2 rounded w-fit  object-cover text-sm ">
            114km
          </div>
        </div>
        <div className="mt-2">55,9999</div>
        <div className="mt-2 flex gap-1">
          <p>1998/mo</p>
          <p className="text-sm text-gray-500"> for 2 years 0 downpayment</p>
        </div>
        <div className="flex justify-between items-center border-t border-gray-200">
          <div className="  py-2 text-[10px] text-gray-500">Offer</div>
          <div className="  py-2 text-[10px] text-gray-500">DU_DUBAI</div>
        </div>
      </div>
    </div>
  );
}
