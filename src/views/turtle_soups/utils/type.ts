export type SearchFormType = Api.TurtleSoups.GetTurtleSoupsListReq;

export type TableListType = Api.TurtleSoups.GetTurtleSoupsListResp["list"];

export type TableItemType = TableListType[number];

export type EditFormType = Api.TurtleSoups.UpdateTurtleSoupsReq;
