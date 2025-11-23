declare namespace Api.Banner {
  type ActivityShelfStatusEnum =
    import("@/enums/activity").ActivityShelfStatusEnum;
  type BannerTypeEnum = import("@/enums/banner").BannerTypeEnum;

  interface Banner {
    /** bannerId */
    id: number;

    /** banner名称 */
    name: string;

    /** banner类型 */
    type: BannerTypeEnum;

    /** banner图片 */
    cover_url: string;

    /** banner链接 */
    link_url: string;

    /** banner状态 */
    status: ActivityShelfStatusEnum;

    /** 开始时间 */
    from_time: string;

    /** 结束时间 */
    to_time: string;

    /** 排序 */
    sort: number;

    /** 活动ID */
    activity_id: number;
  }

  /**
   * banner列表相关分页参数
   */
  type BannerPageParams = {
    page_no?: number;
    page_size?: number;
  };

  /**
   * 获取Banner列表请求参数
   */
  type GetBannerListParams = BannerPageParams & {
    /** 状态 */
    type?: "all" | ActivityShelfStatusEnum;
    /** bannerId或名称 */
    id_or_name?: string;
    /** 开始时间 */
    from_time?: string;
    /** 结束时间 */
    to_time?: string;
  };

  /**
   * 获取Banner列表响应类型
   */
  type GetBannerListRes = {
    /** banner列表 */
    banners: Banner[];
    /** 总条数 */
    total: number;
  };

  /**
   * 创建/更新Banner请求参数
   */
  type AddOrUpdateBannerParams = Omit<Banner, "id" | "cover_url"> & {
    /** banner图片 */
    cover?: string;
    id?: number;
  };
}
