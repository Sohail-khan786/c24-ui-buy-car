import { Checkbox } from "antd";
import CustomSearch from "./CustomSearch";
import { DownCircleFilled, UpCircleFilled } from "@ant-design/icons";
import { useState } from "react";

export default function FilterContent() {
  const [showSubFilterType, setShowSubFilterType] = useState<boolean>(false);

  const onExpandMore = () => {
    setShowSubFilterType(true);
  };

  const onExpandLess = () => {
    setShowSubFilterType(false);
  };
  return (
    <div>
      <div className="w-full">
        <CustomSearch
          onInputChange={() => {}}
          onSearchInputClick={() => {}}
          value={""}
        />
      </div>
      <div className="text-l font-semibold">All brands</div>
      <div
        className={`border border-gray-300 p-2 rounded-xl ${showSubFilterType ? "bg-violet-100" : ""}`}
      >
        <div
          className={`py-2 ${
            showSubFilterType ? "border-b border-dotted border-gray-400" : ""
          }`}
        >
          <div className="flex justify-between">
            <Checkbox>
              Nissan<span className="text-gray-400 text-[12px] mr-2">(20)</span>
            </Checkbox>
            <div className="text-xl text-violet-300">
              {!showSubFilterType && (
                <DownCircleFilled onClick={onExpandMore} />
              )}
              {showSubFilterType && <UpCircleFilled onClick={onExpandLess} />}
            </div>
          </div>
        </div>

        {showSubFilterType && (
          <div className="py-2">
            <div className="flex justify-between">
              <Checkbox>
                Mistubushi
                <span className="text-gray-400 text-[12px] mr-2">(20)</span>
              </Checkbox>
              <div className="text-xl text-violet-300">
                <DownCircleFilled />
              </div>
            </div>
            <div className="flex justify-between">
              <Checkbox>
                Toyota
                <span className="text-gray-400 text-[12px] mr-2">(20)</span>
              </Checkbox>
              <div className="text-xl text-violet-300">
                <DownCircleFilled />
              </div>
            </div>

            <div className="flex justify-between">
              <Checkbox>
                Honda
                <span className="text-gray-400 text-[12px] mr-2">(20)</span>
              </Checkbox>
              <div className="text-xl text-violet-300">
                <DownCircleFilled />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
