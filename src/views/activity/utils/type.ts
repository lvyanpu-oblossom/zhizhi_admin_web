export type SearchFormType = Omit<
  Api.Activity.GetActivityListParams,
  keyof Api.BasePageParams
>;

export type TableListType = Api.Activity.GetActivityListRes["activities"];

export type TableItemType = TableListType[number];

export type EditFormType = Api.Activity.AddEditActivityParams & {
  timeRange?: string[];
};
