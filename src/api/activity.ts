import { http } from "@/utils/http";

/**
 * 获取活动列表
 */
export const apiGetActivityList = (
  params: Api.Activity.GetActivityListParams
) => {
  const { type, ...rest } = params;

  return http.echoRequest<Api.BaseResponse<Api.Activity.GetActivityListRes>>(
    "get",
    `/api/explore/activities/${type}`,
    {
      params: rest
    }
  );
};

/**
 * 添加活动
 */
export const apiAddActivity = (data: Api.Activity.AddEditActivityParams) => {
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/explore/activities`,
    {
      data
    }
  );
};

/**
 * 更新活动
 */
export const apiUpdateActivity = (data: Api.Activity.AddEditActivityParams) => {
  return http.echoRequest<Api.BaseResponse<any>>(
    "patch",
    `/api/explore/activities/${data.id}`,
    {
      data
    }
  );
};

/**
 * 获取活动内容列表
 */
export const apiGetActivityContentList = (
  params: Api.Activity.GetActivityContentListParams
) => {
  // console.log(params);

  const { activity_id, ...rest } = params;
  return http.echoRequest<
    Api.BaseResponse<Api.Activity.GetActivityContentListRes>
  >("get", `/api/explore/activities/${activity_id}/works`, {
    params: rest
  });

  // /**
  //  * 模拟数据
  //  */
  // return new Promise<Api.BaseResponse<Api.Activity.GetActivityContentListRes>>(
  //   resolve => {
  //     setTimeout(() => {
  //       resolve({
  //         success: true,
  //         data: {
  //           works: [
  //             {
  //               id: 1,
  //               name: "活动内容1",
  //               type: "小说",
  //               status: 1,
  //               avatar: "https://www.baidu.com",
  //               favorites: 100,
  //               visitors: 1000,
  //               description:
  //                 "活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介活动内容1的简介",
  //               additional: "额外信息1"
  //             },
  //             {
  //               id: 2,
  //               name: "活动内容2",
  //               type: "角色",
  //               status: 1,
  //               avatar: "https://www.baidu.com",
  //               favorites: 100,
  //               visitors: 1000,
  //               description:
  //                 "活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介活动内容2的简介",
  //               additional: "额外信息2"
  //             }
  //           ],
  //           total: 1
  //         }
  //       });
  //     }, 1000);
  //   }
  // );
};

/**
 * 置顶活动内容
 */
export const apiTopActivityContent = (
  data: Api.Activity.TopActivityContentParams
) => {
  const { activity_id, work_id } = data;
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/explore/activities/${activity_id}/top/${work_id}`
  );
};

/**
 * 置底活动内容
 */
export const apiBottomActivityContent = (
  data: Api.Activity.BottomActivityContentParams
) => {
  const { activity_id, work_id } = data;
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/explore/activities/${activity_id}/bottom/${work_id}`
  );
};

/**
 * 移除活动内容
 */
export const apiRemoveActivityContent = (
  data: Api.Activity.RemoveActivityContentParams
) => {
  const { activity_id, ...rest } = data;
  return http.echoRequest<Api.BaseResponse<any>>(
    "delete",
    `/api/explore/activities/${activity_id}/works`,
    {
      data: rest
    }
  );
};

/**
 * 添加活动内容
 */
export const apiAddActivityContent = (
  data: Api.Activity.AddActivityContentParams
) => {
  const { activity_id, ...rest } = data;
  return http.echoRequest<Api.BaseResponse<any>>(
    "post",
    `/api/explore/activities/${activity_id}/works`,
    {
      data: rest
    }
  );
};
