declare namespace Api.WishFeedback {
  interface Wish {
    /** 用户id */
    user_id: string;
    /** 许愿时间 */
    wish_time: string;
    /** 许愿内容 图片/视频许愿内容 前端通过mimetype判断下是图片还是视频类型相应展示 */
    wish_list: string[];
    /** 文字许愿内容 */
    wish_text: string;
  }

  type GetWishListParams = Api.EchoPageParams & {
    app_id: "zhizhi";
    type: "wish" | "feedback";
  };

  type GetWishListRes = {
    total: number;
    data: Wish[];
  };
}
