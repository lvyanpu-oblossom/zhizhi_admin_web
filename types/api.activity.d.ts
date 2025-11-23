declare namespace Api.Activity {
  type ActivityShelfStatusEnum =
    import("@/enums/activity").ActivityShelfStatusEnum;

  type ActivityContentTypeEnum =
    import("@/enums/activity").ActivityContentTypeEnum;

  type ContentType = "bound" | "unbound";

  interface Activity {
    /** 活动ID */
    id: number;

    /** 活动名称 */
    name: string;

    /** 活动图标 */
    icon?: string;

    /** 活动简介 */
    description: string;

    /** 活动状态 (上架/下架) */
    status: ActivityShelfStatusEnum;

    /** 活动排序，数值越小越靠前 */
    sort: number;

    /** 活动开始时间 */
    from_time: string;

    /** 活动结束时间 */
    to_time: string;
  }

  /**
   * 活动列表相关分页参数
   */
  type ActivePageParams = {
    page_no?: number;
    page_size?: number;
  };

  /**
   * 获取活动列表参数类型
   */
  type GetActivityListParams = ActivePageParams & {
    id_or_name?: string;
    time?: string[];
    type?: ActivityShelfStatusEnum | "all";
    from_time?: string;
    to_time?: string;
  };

  /**
   * 获取活动列表响应类型
   */
  type GetActivityListRes = {
    activities: Activity[];
    total: number;
  };

  /**
   * 添加、编辑活动传递参数
   */
  type AddEditActivityParams = Omit<Activity, "id"> & {
    id?: Activity["id"];
  };

  /**
   * 活动内容类型
   */
  interface ActivityContentType {
    /** 活动内容ID */
    id: number;
    /** 名称 */
    name: string;
    /** 类别 */
    type: ActivityContentTypeEnum;
    /** 状态 */
    status: number;
    /** 头像 */
    avatar: string;
    /** 收藏数 */
    favorites: number;
    /** 访问量 */
    visitors: number;
    /** 介绍 */
    description: string;
    /** 额外信息 */
    additional: string;
  }

  /**
   * 获取活动内容列表参数类型
   */
  type GetActivityContentListParams = ActivePageParams & {
    activity_id: number;
    type?: "include" | "exclude";
    work_type?: ActivityContentTypeEnum | "";
  };

  /**
   * 获取活动内容列表响应类型
   */
  type GetActivityContentListRes = {
    works: ActivityContentType[];
    total: number;
  };

  /**
   * 置顶活动内容参数类型
   */
  type TopActivityContentParams = {
    activity_id: number;
    work_id: number;
  };

  /**
   * 置底活动内容参数类型
   */
  type BottomActivityContentParams = TopActivityContentParams;

  /**
   * 移除活动内容参数类型
   */
  type RemoveActivityContentParams = {
    activity_id: number;
    works: number[];
  };

  /**
   * 添加活动内容参数类型
   */
  type AddActivityContentParams = RemoveActivityContentParams;
}
