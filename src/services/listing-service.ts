import axios from "axios";
import type {
  CarCardType,
  CarSearchSuggestionItem,
} from "../types/api-response-types";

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

export const getSearchListSuggestion = async (
  searchText: string,
): Promise<CarSearchSuggestionItem[]> => {
  try {
    const response = await axios.get(
      `https://c24-bff-service-stage.qac24svc.dev/api/v1/suggestion?text=${searchText}`,
      {
        headers: {
          "x-tenant-id": "UAE_CAR_LISTING",
          x_experiment_id: "d1c65cb4-7273-4d4e-8b6c-3378530f1a47",
        },
      },
    );
    return response?.data as CarSearchSuggestionItem[];
  } catch (error) {
    console.error("Error fetching car list:", error);
    return [];
  }
};

export const getFilters = async (payload: any) => {
  try {
    const response = await axios.post(
      `https://c24-bff-service-stage.qac24svc.dev/api/v1/facets-v3`,
      payload,
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching car list:", error);
    return {};
  }
};
