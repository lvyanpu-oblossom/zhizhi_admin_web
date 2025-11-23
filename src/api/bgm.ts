import { http } from "@/utils/http";

/**
 * 创建Bgm
 */
export const apiAddBgm = (data: Api.Bgm.CreateBgmReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Bgm.CreateBgmResp>>(
  return http.request<Api.BaseResponse<Api.Bgm.CreateBgmResp>>(
    "post",
    `/api/bgm`,
    {
      data
    }
  );
};

/**
 * 更新Bgm
 */
export const apiUpdateBgm = (data: Api.Bgm.UpdateBgmReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Bgm.UpdateBgmResp>>(
  return http.request<Api.BaseResponse<Api.Bgm.UpdateBgmResp>>(
    "patch",
    `/api/bgm/${data.id}`,
    {
      data
    }
  );
};

/**
 * 批量删除Bgm
 */
export const apiDeleteBgms = (data: Api.Bgm.DeleteBgmsReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Bgm.DeleteBgmsResp>>(
  return http.request<Api.BaseResponse<Api.Bgm.DeleteBgmsResp>>(
    "delete",
    `/api/bgm`,
    {
      data
    }
  );
};

/**
 * 获取Bgm列表
 */
export const apiGetBgmList = (params: Api.Bgm.GetBgmListReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Bgm.GetBgmListResp>>(
  return http.request<Api.BaseResponse<Api.Bgm.GetBgmListResp>>(
    "get",
    `/api/bgm`,
    {
      params
    }
  );
};

/**
 * 获取BgmSimple列表
 */
export const apiGetBgmSimpleList = (params: Api.Bgm.GetBgmSimpleListReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Bgm.GetBgmSimpleListResp>>(
  return http.request<Api.BaseResponse<Api.Bgm.GetBgmSimpleListResp>>(
    "get",
    `/api/bgm/simplelist`,
    {
      params
    }
  );
};
