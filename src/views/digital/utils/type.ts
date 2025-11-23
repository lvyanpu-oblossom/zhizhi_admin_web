import type { DigitalStatus } from "@/enums/digital";

export type SearchFormType = Omit<
  Api.Story.Digital.DigitalListParams,
  keyof Api.BasePageParams
> & {
  statusList: DigitalStatus[];
};

export type TableListType = Api.Story.Digital.DigitalListRes["data"];

export type TableItemType = TableListType[number];
