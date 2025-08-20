import request from "@/utils/request";

export const fetchMenu = () => {
  return request.get<API.MenuResponse>("/api/menu");
};

export const fetchPublicData = () => {
  return request.get<API.PublicDataResponse>("/api/public-data");
};

// 获取下级行政区划
// /tencent-api/ws/district/v1/list  获取全国省市区
export const fetchDistricts = (params?: { [key: string]: any }) => {
  return request.get(
    "/tencent-api/ws/district/v1/getchildren",
    { key: import.meta.env.VITE_TENCENT_MAP_KEY, ...params },
    {
      baseURL: "",
    }
  );
};
