export type SearchFormType = Omit<
  Api.Activity.GetActivityContentListParams,
  "activity_id" | keyof Api.Activity.ActivePageParams
>;

export type TableListType = Api.Activity.GetActivityContentListRes["works"];

export type TableListItemType = TableListType[number];

export type PropsContentStatus = "bound" | "unbound";
