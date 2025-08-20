import request from "@/utils/request";

export const getcategoryBrands = (id: number) => {
  return request.get<API.OptionItem[]>(`/api/brands/${id}`);
};
