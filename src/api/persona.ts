import { http } from "@/utils/http";

/**
 * 创建Persona
 */
export const apiAddPersona = (data: Api.Persona.CreatePersonaReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Persona.CreatePersonaResp>>(
  return http.request<Api.BaseResponse<Api.Persona.CreatePersonaResp>>(
    "post",
    `/api/persona`,
    {
      data
    }
  );
};

/**
 * 更新Persona
 */
export const apiUpdatePersona = (data: Api.Persona.UpdatePersonaReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Persona.UpdatePersonaResp>>(
  return http.request<Api.BaseResponse<Api.Persona.UpdatePersonaResp>>(
    "patch",
    `/api/persona/${data.id}`,
    {
      data
    }
  );
};

/**
 * 批量删除Persona
 */
export const apiDeletePersonas = (data: Api.Persona.DeletePersonasReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Persona.DeletePersonasResp>>(
  return http.request<Api.BaseResponse<Api.Persona.DeletePersonasResp>>(
    "delete",
    `/api/persona`,
    {
      data
    }
  );
};

/**
 * 获取Persona列表
 */
export const apiGetPersonaList = (params: Api.Persona.GetPersonaListReq) => {
  //return http.echoRequest<Api.BaseResponse<Api.Persona.GetPersonaListResp>>(
  return http.request<Api.BaseResponse<Api.Persona.GetPersonaListResp>>(
    "get",
    `/api/persona`,
    {
      params
    }
  );
};

/**
 * 获取PersonaSimple列表
 */
export const apiGetPersonaSimpleList = (
  params: Api.Persona.GetPersonaSimpleListReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.Persona.GetPersonaSimpleListResp>>(
  return http.request<Api.BaseResponse<Api.Persona.GetPersonaSimpleListResp>>(
    "get",
    `/api/personas/simplelist`,
    {
      params
    }
  );
};
