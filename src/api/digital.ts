// import { DigitalStatus } from "@/enums/digital";
import { http } from "@/utils/http";

/**
 * 发布为数字人
 */
export const apiPublishDigital = (
  data: Api.Story.Digital.PublishDigitalParams
) => {
  return http.request<Api.BaseResponse<any>>("post", `/api/digital/publish`, {
    data
  });
};

/**
 * 数字人列表
 */
export const apiDigitalList = (params: Api.Story.Digital.DigitalListParams) => {
  return http.request<Api.BaseResponse<Api.Story.Digital.DigitalListRes>>(
    "get",
    `/api/digital/list`,
    {
      params
    }
  );
  // console.log(params);
  /** 模拟数据 */
  // return new Promise<Api.BaseResponse<Api.Story.Digital.DigitalListRes>>(
  //   resolve => {
  //     const image = "/character_avatars/5fc78d20bde94398adb01f6aa4481e64.jpg";
  //     const audio = "man_269";
  //     const digital_id = "1950105968855486464";
  //     resolve({
  //       success: true,
  //       data: {
  //         data: [
  //           {
  //             story_id: 1,
  //             id: 1,
  //             character_name: "角色1",
  //             status: DigitalStatus.Generating,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 0
  //           },
  //           {
  //             story_id: 1,
  //             id: 2,
  //             character_name: "角色2",
  //             status: DigitalStatus.UnAudited,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 1
  //           },
  //           {
  //             story_id: 1,
  //             id: 3,
  //             character_name: "角色3",
  //             status: DigitalStatus.GenerateFailed,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 2
  //           },
  //           {
  //             story_id: 1,
  //             id: 4,
  //             character_name: "角色4",
  //             status: DigitalStatus.AuditPassed,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 3
  //           },
  //           {
  //             story_id: 1,
  //             id: 5,
  //             character_name: "角色5",
  //             status: DigitalStatus.Invalid,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 4
  //           },
  //           {
  //             story_id: 1,
  //             id: 6,
  //             character_name: "角色6",
  //             status: DigitalStatus.UnAudited,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 5
  //           },
  //           {
  //             story_id: 1,
  //             id: 7,
  //             character_name: "角色7",
  //             status: DigitalStatus.UnAudited,
  //             source: "1",
  //             audio,
  //             image,
  //             review_time: "",
  //             reviewer: "管理员",
  //             digital_id: digital_id + 6
  //           }
  //         ],
  //         total: 7
  //       }
  //     });
  //   }
  // );
};

/**
 * 数字人审核通过 / 作废
 */
export const apiUpdateDigitalStatus = (
  data: Api.Story.Digital.UpdateDigitalStatusParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>("patch", `/api/digital/${id}`, {
    data: rest
  });
};

/**
 * 数字人重新生成
 */
export const apiRegenerateDigital = (
  data: Api.Story.Digital.RegenerateDigitalParams
) => {
  const { id } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/digital/regenerate/${id}`
  );
};

/**
 * 数字人上架下架
 */
export const apiDigitalShelveUpOrDown = (
  data: Api.Story.Digital.DigitalShelveUpOrDownParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/digital/shelve/${id}`,
    {
      data: rest
    }
  );
};

/**
 * 数字人推荐取消推荐
 */
export const apiDigitalChangeRecommendStatus = (
  data: Api.Story.Digital.DigitalChangeRecommendStatusParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/digital/recommend/${id}`,
    {
      data: rest
    }
  );
};

/**
 * 获取数字人邀请列表
 */
export const apiGetDigitalInviteList = (
  params: Api.Digital.DigitalInvite.DigitalInviteListParams
) => {
  return http.echoRequest<
    Api.BaseResponse<Api.Digital.DigitalInvite.DigitalInviteListRes>
  >("get", `/api/manage/invite/applies`, {
    params
  });
};

/**
 * 数字人邀请审核通过
 */
export const apiApproveDigitalInvite = (
  data: Api.Digital.DigitalInvite.ApproveDigitalInviteParams
) => {
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/manage/invite/approve`,
    {
      data
    }
  );
};

/**
 * 数字人邀请审核拒绝
 */
export const apiDeclineDigitalInvite = (
  data: Api.Digital.DigitalInvite.DeclineDigitalInviteParams
) => {
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/manage/invite/decline`,
    {
      data
    }
  );
};
