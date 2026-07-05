import type { NavigatorScreenParams } from '@react-navigation/native';

export type ConsultationStackParamList = {
  DoctorList: undefined;
  DoctorDetails: { doctorId: string };
  Slots: { doctorId: string };
  Upcoming: undefined;
};

export type ShopStackParamList = {
  ProductList: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  Wishlist: undefined;
  Checkout: undefined;
};

export type RecordsStackParamList = {
  Timeline: undefined;
  RecordDetail: { recordId: string };
};

export type RootTabParamList = {
  Consultation: NavigatorScreenParams<ConsultationStackParamList> | undefined;
  Shop: NavigatorScreenParams<ShopStackParamList> | undefined;
  Records: NavigatorScreenParams<RecordsStackParamList> | undefined;
  Settings: undefined;
};
