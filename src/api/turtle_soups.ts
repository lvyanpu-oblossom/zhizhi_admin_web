import { http } from "@/utils/http";

/**
 * 创建TurtleSoups
 */
export const apiAddTurtleSoups = (
  data: Api.TurtleSoups.CreateTurtleSoupsReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.TurtleSoups.CreateTurtleSoupsResp>>(
  return http.request<Api.BaseResponse<Api.TurtleSoups.CreateTurtleSoupsResp>>(
    "post",
    `/api/turtle_soups`,
    {
      data
    }
  );
};

/**
 * 更新TurtleSoups
 */
export const apiUpdateTurtleSoups = (
  data: Api.TurtleSoups.UpdateTurtleSoupsReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.TurtleSoups.UpdateTurtleSoupsResp>>(
  return http.request<Api.BaseResponse<Api.TurtleSoups.UpdateTurtleSoupsResp>>(
    "patch",
    `/api/turtle_soups/${data.id}`,
    {
      data
    }
  );
};

/**
 * 批量删除TurtleSoups
 */
export const apiDeleteTurtleSoupss = (
  data: Api.TurtleSoups.DeleteTurtleSoupssReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.TurtleSoups.DeleteTurtleSoupssResp>>(
  return http.request<Api.BaseResponse<Api.TurtleSoups.DeleteTurtleSoupssResp>>(
    "delete",
    `/api/turtle_soups`,
    {
      data
    }
  );
};

/**
 * 获取TurtleSoups列表
 */
export const apiGetTurtleSoupsList = (
  params: Api.TurtleSoups.GetTurtleSoupsListReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.TurtleSoups.GetTurtleSoupsListResp>>(
  return http.request<Api.BaseResponse<Api.TurtleSoups.GetTurtleSoupsListResp>>(
    "get",
    `/api/turtle_soups`,
    {
      params
    }
  );
};

/**
 * 获取TurtleSoupsSimple列表
 */
export const apiGetTurtleSoupsSimpleList = (
  params: Api.TurtleSoups.GetTurtleSoupsSimpleListReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.TurtleSoups.GetTurtleSoupsSimpleListResp>>(
  return http.request<
    Api.BaseResponse<Api.TurtleSoups.GetTurtleSoupsSimpleListResp>
  >("get", `/api/turtle_soups/simplelist`, {
    params
  });
};

export const apiUpdateTurtleSoupsStatus = (id: string, status: number) => {
  return http.request<Api.BaseResponse<any>>(
    "patch",
    "/api/turtle_soups/status",
    {
      data: {
        id,
        status
      }
    }
  );
};

/**
 * 更新TurtleSoupsShelveStatus
 */
export const apiUpdateTurtleSoupsShelveStatus = (
  id: number,
  shelve_status: number
) => {
  return http.request<Api.BaseResponse<any>>(
    "patch",
    "/api/turtle_soups/shelve_status",
    {
      data: {
        id,
        shelve_status
      }
    }
  );
};

/**
 * 更新TurtleSoupsRecommendStatus
 */
export const apiUpdateTurtleSoupsRecommendStatus = (
  id: number,
  recommend_status: number
) => {
  return http.request<Api.BaseResponse<any>>(
    "patch",
    "/api/turtle_soups/recommend_status",
    {
      data: {
        id,
        recommend_status
      }
    }
  );
};

/**
 * 更新TurtleSoupsSynchronizeStatus
 */
export const apiUpdateTurtleSoupsSynchronizeStatus = (
  id: number,
  synchronize_status: number
) => {
  return http.request<Api.BaseResponse<any>>(
    "patch",
    "/api/turtle_soups/synchronize_status",
    {
      data: {
        id,
        synchronize_status
      }
    }
  );
};
