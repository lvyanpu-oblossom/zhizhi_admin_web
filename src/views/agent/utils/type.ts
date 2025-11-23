export type SearchFormType = Omit<
  Api.Agent.AgentListParams,
  keyof Api.BasePageParams
>;

export type TableListType = Api.Agent.AgentListRes["data"];

export type TableItemType = TableListType[number];
