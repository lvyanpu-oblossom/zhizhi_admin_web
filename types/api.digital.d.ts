declare namespace Api.Digital {
  namespace DigitalInvite {
    type DigitalInviteStatus = import("@/enums/digital").DigitalInviteStatus;

    interface DigitalInvite {
      /** id */
      id: number;
      /** 用户id */
      user_id: string;
      /** 邮箱 */
      email: string;
      /** 理由 */
      purpose: string;
      /** 状态 */
      status: DigitalInviteStatus;
      /** 创建时间 */
      create_time: string;
      /** 审批时间 */
      approve_time: string;
      used: boolean;
      used_time: string;
      used_by: string;
    }

    type DigitalInviteListParams = Api.EchoPageParams &
      Partial<Pick<DigitalInvite, "status" | "email">> & {
        /** 开始时间  UTC 时间戳 */
        start_time?: number;
        /** 结束时间  UTC 时间戳*/
        end_time?: number;
      };

    type DigitalInviteListRes = {
      list: DigitalInvite[];
      total: number;
    };

    interface ApproveDigitalInviteParams {
      ids: DigitalInvite["id"][];
    }

    interface DeclineDigitalInviteParams {
      ids: DigitalInvite["id"][];
      reason?: string;
    }
  }
}
