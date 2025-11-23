import { http } from "@/utils/http";

/**
 * 获取Banner列表
 */
export const apiGetBannerList = (params: Api.Banner.GetBannerListParams) => {
  console.log(params);

  const { type, ...rest } = params;
  return http.echoRequest<Api.BaseResponse<Api.Banner.GetBannerListRes>>(
    "get",
    `/api/explore/banners/${type}`,
    {
      params: rest
    }
  );
  // /**
  //  * 模拟数据
  //  */
  // return new Promise<Api.BaseResponse<Api.Banner.GetBannerListRes>>(resolve => {
  //   setTimeout(() => {
  //     resolve({
  //       success: true,
  //       data: {
  //         banners: [
  //           {
  //             id: 1,
  //             name: "banner1",
  //             type: 1,
  //             status: "active",
  //             cover_url: "https://www.baidu.com",
  //             link_url: "https://www.baidu.com",
  //             from_time: "2023-01-01 00:00:00",
  //             to_time: "2023-01-01 00:00:00",
  //             sort: 1,
  //             activity_id: ""
  //           },
  //           {
  //             id: 2,
  //             name: "banner2",
  //             type: 2,
  //             status: "inactive",
  //             cover_url: "https://www.baidu.com",
  //             link_url: "",
  //             from_time: "2023-01-01 00:00:00",
  //             to_time: "2023-01-01 00:00:00",
  //             sort: 2,
  //             activity_id: "2"
  //           }
  //         ],
  //         total: 0
  //       }
  //     });
  //   }, 1000);
  // });
};

/**
 * 创建Banner
 */
export const apiAddBanner = (data: Api.Banner.AddOrUpdateBannerParams) => {
  return http.echoRequest<Api.BaseResponse<Api.Banner.AddOrUpdateBannerParams>>(
    "post",
    "/api/explore/banners",
    {
      data
    }
  );
};

/**
 * 更新Banner
 */
export const apiUpdateBanner = (data: Api.Banner.AddOrUpdateBannerParams) => {
  return http.echoRequest<Api.BaseResponse<Api.Banner.AddOrUpdateBannerParams>>(
    "patch",
    `/api/explore/banners/${data.id}`,
    {
      data
    }
  );
};
