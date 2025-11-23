import { http } from "@/utils/http";

/**
 * 获取许愿列表
 */
export const apiGetWishList = (params: Api.WishFeedback.GetWishListParams) => {
  return http.request<Api.BaseResponse<Api.WishFeedback.GetWishListRes>>(
    "get",
    `/api/feedback/list`,
    {
      params
    }
  );
  // /**
  //  * 模拟数据
  //  */
  // return new Promise<Api.BaseResponse<Api.WishFeedback.GetWishListRes>>(
  //   resolve => {
  //     console.log(params);
  //     setTimeout(() => {
  //       resolve({
  //         success: true,
  //         data: {
  //           data: [
  //             {
  //               user_id: "1",
  //               wish_list: [
  //                 "https://app.zhizhi.me/agent_video/c428c44938f447ba8fc2b5d38d980521.mp4",
  //                 "https://app.zhizhi.me/digital_human_custom/33d185b5187c46bb86477516bd18ee81.png",
  //                 "https://app.zhizhi.me/agent_video/c428c44938f447ba8fc2b5d38d980521.mp4",
  //                 "https://app.zhizhi.me/digital_human_custom/33d185b5187c46bb86477516bd18ee81.png",
  //                 "https://app.zhizhi.me/agent_video/c428c44938f447ba8fc2b5d38d980521.mp4",
  //                 "https://app.zhizhi.me/digital_human_custom/33d185b5187c46bb86477516bd18ee81.png"
  //               ],
  //               wish_time: "2023-01-01 00:00:00",
  //               wish_text: "我想许愿"
  //             }
  //           ],
  //           total: 0
  //         }
  //       });
  //     }, 1000);
  //   }
  // );
};
