import axios from "axios";
import type { CarCardType } from "../types/api-response-types";

const getCarListResponseParsed = (response: any): CarCardType[] => {
  const carList: CarCardType[] = [];

  const traverse = (obj: any) => {
    if (!obj || typeof obj !== "object") return;

    if (Array.isArray(obj)) {
      obj.forEach(traverse);
      return;
    }

    if (obj.type === "SINGLE_CAR_CARD" && obj.data?.carCard) {
      carList.push(obj.data?.carCard);
      return;
    }

    Object.values(obj).forEach(traverse);
  };

  traverse(response);

  return carList;
};

export const getCarList = async (payload: any): Promise<CarCardType[]> => {
  try {
    const response = await axios.post(
      `https://c24-bff-service-stage.qac24svc.dev/api/v1/listing-page`,
      payload,
    );
    const parsedResponse = getCarListResponseParsed(response.data);
    return parsedResponse;
  } catch (error) {
    console.error("Error fetching car list:", error);
    return [];
  }
};
