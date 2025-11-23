export type SearchFormType = Omit<
  Api.Banner.GetBannerListParams,
  keyof Api.Banner.BannerPageParams
> & {
  timeRange?: string[];
};

export type TableListType = Api.Banner.GetBannerListRes["banners"];

export type TableItemType = TableListType[number];

export type EditFormType = Omit<
  Api.Banner.AddOrUpdateBannerParams,
  "cover_url"
> & {
  timeRange: string[];
  cover: string;
};
