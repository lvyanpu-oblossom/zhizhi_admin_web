export type SearchFormType = Omit<
  Api.Digital.DigitalInvite.DigitalInviteListParams,
  keyof Api.EchoPageParams
> & {
  timeRange: string[];
};

export type TableListType =
  Api.Digital.DigitalInvite.DigitalInviteListRes["list"];

export type TableItemType = TableListType[number];
