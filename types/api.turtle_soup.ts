/* eslint-disable @typescript-eslint/no-namespace */
declare namespace Api.TurtleSoup {
  type ShelveStatus = import("@/enums/common").ShelveStatus;
  interface TurtleSoup {
    id?: number;

    work_id?: number;

    cover?: string;

    name: string;

    question: string;

    answer: string;

    round: number;

    status: ShelveStatus;

    description?: string;
  }

  /**
   * 活动列表相关分页参数
   */
  type TurtleSoupPageParams = {
    page_no?: number;
    page_size?: number;
  };

  /**
   * 获取活动列表参数类型
   */
  type GetTurtleSoupListParams = TurtleSoupPageParams & {};

  /**
   * 获取活动列表响应类型
   */
  type GetTurtleSoupListRes = {
    turtleSoups: TurtleSoup[];
    total: number;
  };

  type AddEditTurtleSoupParams = Omit<TurtleSoup, "id"> & {
    id?: TurtleSoup["id"];
  };
}
