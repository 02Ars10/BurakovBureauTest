interface IPageData {
  ID: string;
  NAME: string;
  CODE: string;
  BANNERS: IBanner[];
  HITS: IHitProduct[][];
}

export interface IBanner {
  ID: string;
  SORT: string;
  NAME: string;
  CODE: string;
  PREVIEW_PICTURE: string;
}

export interface IHitProduct {
  ID: string;
  SORT: string;
  CODE: string;
  NAME: string;
  PRICE: number;
  QUANTITY: number;
  PREVIEW_PICTURE: string;
}

interface IMetaInfo {
  ELEMENT_META_TITLE: string;
  ELEMENT_META_DESCRIPTION: string;
}

interface IMeta {
  META: IMetaInfo;
  class: string;
  version: string;
}

export interface IApiResponse {
  data: IPageData;
  meta: IMeta;
}
