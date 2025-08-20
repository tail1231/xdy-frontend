declare namespace API {
  interface ResType<T = any> {
    code: number;
    message: string;
    data: T;
  }

  interface DistrictApiResponse {
    data_version: string;
    message: string;
    request_id: string;
    status: number;
    result: [
      API.ProvinceResponse[],
      API.CityResponse[],
      API.DistrictResponse[]
    ];
  }

  interface ServiceErrorResponse {
    code: string;
    message: string;
  }

  interface Pagination {
    pageSize: number;
    current: number;
    total: number;
    totalPages: number;
  }

  interface OrderItem {
    purchaseTime: string;
    orderId: number;
    username: string;
    phoneNumber: string;
    address: string;
    model: string;
    createdAt: string;
    updatedAt: string;
    isNew: number;
    price: number;
    quantity: number;
    paymentMethod: number;
    notes: string;
    category_id: number;
    category_name: string;
  }

  interface OrderResponse {
    list: OrderItem[];
    pagination: Pagination;
  }
  interface MenuItem {
    key: string;
    icon: string;
    label: string;
    hidden?: boolean;
    children?: MenuItem[];
  }

  interface OptionItem {
    value: number;
    label: string;
  }

  interface PublicDataResponse {
    isNewOptions: OptionItem[];
    paymentMethods: OptionItem[];
    categories: OptionItem[];
  }

  interface MenuResponse {
    menus: MenuItem[];
    permissions: string[];
  }

  interface UserLoginResponse {
    token: string;
    userId: number;
    username: string;
  }

  interface CustomerItem {
    customerId: number;
    customerName: string;
    phoneNumber: string;
    address: string;
    purchasePower: string;
    purchaseCount: number;
    createdAt: string;
    updatedAt: string;
  }
  interface CustomerResponse {
    list: CustomerItem[];
    pagination: Pagination;
  }

  interface Location {
    lat: number;
    lng: number;
  }

  interface ProvinceResponse {
    id: string;
    name?: string;
    fullname: string;
    pinyin?: string[];
    location: Location;
    cidx?: number[];
  }

  interface CityResponse {
    id: string;
    name: string;
    fullname: string;
    pinyin: string[];
    location: Location;
  }

  interface DistrictResponse {
    id: string;
    fullname: string;
    location: Location;
  }
}
