import { HeartOutlined } from "@ant-design/icons";
import type { CarCardType } from "../types/api-response-types";

export default function CarCard({ carItem }: { carItem: CarCardType }) {
  const {
    carName,
    year,
    subtitle,
    carInfoBadges,
    listingPrice,
    emiDetails,
    location,
    assurance,
    carTag,
    listingImage,
    businessTagV2,
  } = carItem || {};

  // TODO_LISTING_PAGE : fix this color thing , create a proper utility function to get the color based on variant and displayText amd handle the case when variant is not present or displayText is not present
  let tagColor = "";
  let textColor = "";
  if (carTag?.variant === "warning") {
    tagColor = "bg-yellow-300";
    textColor = "text-black";
  } else if (carTag?.variant === "success") {
    tagColor = "bg-green-500";
    textColor = "text-white";
  } else if (carTag?.variant === "Hot Deal") {
    tagColor = "bg-red-500";
    textColor = "text-white";
  }
  return (
    <div className="flex  border border-gray-200  rounded-lg  h-[188px] w-[100%] relative">
      <div
        className={`w-fit ${tagColor} truncate absolute top-0 left-0 px-2 rounded-tl-lg ${textColor} text-sm`}
      >
        {carTag?.displayText}
      </div>
      <div className=" min-w-[140px] border-r border-gray-200 px-1.5 flex flex-col justify-between ">
        <div className="h-full flex justify-center items-center">
          <div className="h-[100px] flex justify-center items-center pt-5">
            <img
              src={listingImage?.uri}
              alt={carName}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
        <div className="flex justify-center items-center pb-1.5">
          <img
            src={businessTagV2?.media?.url}
            alt={businessTagV2?.media?.alt}
          />
        </div>
      </div>
      <div className="px-3 py-2 w-full">
        <div className="flex justify-between">
          <div className="max-w-[200px] truncate">
            {year} {carName}
          </div>
          <div>
            <HeartOutlined />
          </div>
        </div>
        <div className="mt-2 text-gray-500 max-w-[200px] truncate">
          {subtitle}
        </div>
        <div className="mt-2 text-gray-500 flex gap-1.5">
          {carInfoBadges?.map((badge) => {
            return (
              <div className="bg-gray-200 text-gray-500 py-1 px-2 rounded w-fit  object-cover text-sm ">
                {badge.text}
              </div>
            );
          })}
        </div>
        <div className="mt-2">{listingPrice?.value}</div>
        <div className="mt-2 flex gap-1">
          <p>
            {emiDetails?.displayText} {emiDetails?.frequency}
          </p>
          <p className="text-sm text-gray-500"> {emiDetails?.subText}</p>
        </div>
        <div className="flex justify-between items-center border-t border-gray-200">
          {assurance && (
            <div className="  py-2 text-[10px] text-green-700">
              {assurance?.media?.alt}
            </div>
          )}
          <div className="  py-2 text-[10px] text-gray-500">
            {location?.hubName}
          </div>
        </div>
      </div>
    </div>
  );
}
