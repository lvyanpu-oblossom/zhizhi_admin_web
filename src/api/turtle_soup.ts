import { http } from "@/utils/http";

/**
 * 获取海龟汤列表
 */
export const apiGetTurtleSoupList = (
  params: Api.TurtleSoup.GetTurtleSoupListParams
) => {
  return http.request<Api.BaseResponse<Api.TurtleSoup.GetTurtleSoupListRes>>(
    "get",
    "/api/turtle_soup/list",
    {
      params
    }
  );
};

/**
 * 添加/编辑海龟汤
 */
export const apiUpsertTurtleSoup = (data: Api.TurtleSoup.TurtleSoup) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    "/api/turtle_soup/upsert",
    {
      data
    }
  );
};

export const apiSyncTurtleSoup = (data: Api.TurtleSoup.TurtleSoup) => {
  return http.request<Api.BaseResponse<any>>("post", "/api/turtle_soup/sync", {
    data
  });
};

export const apiTurtleSoupStatus = (
  id: string,
  status: Api.TurtleSoup.ShelveStatus
) => {
  return http.request<Api.BaseResponse<any>>(
    "patch",
    "/api/turtle_soup/status",
    {
      data: {
        id,
        status
      }
    }
  );
};
