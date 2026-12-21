import { Checkbox } from "antd";

export default function FilterContentOptions({
  selectedFilter,
  onCheckBoxSelect,
}: {
  selectedFilter: object;
  onCheckBoxSelect: () => void;
}) {
  return (
    <div>
      <div className="font-semibold mb-2">{selectedFilter?.title}</div>

      {(selectedFilter?.options).map((optionItem) => {
        return (
          <div className=" border border-gray-300 rounded-xl  mb-2">
            <div className="pl-2  flex justify-between">
              <div className="w-[100%] mr-2.5 py-2">
                <Checkbox
                  onChange={() => {
                    onCheckBoxSelect(optionItem);
                  }}
                ></Checkbox>
                <div className="flex gap-2">
                  <div className="font-semibold ">{optionItem?.display}</div>
                  <div className="text-gray-400 text-[13px]">
                    ({optionItem?.count})
                  </div>
                </div>
                <div className="text-gray-400 text-xs">
                  {optionItem?.description}
                </div>
              </div>
              <div className="min-w-[88px] ">
                <img
                  src={`${optionItem.icon}`}
                  className="h-[110px] rounded-tr-xl rounded-br-xl"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
