import mockData from "@/mock-data.json";

export type MockDataResponse = typeof mockData;

export const fetchMockData = async (): Promise<MockDataResponse> => {
  return new Promise((resolve) => {
    resolve(mockData);
  });
};
