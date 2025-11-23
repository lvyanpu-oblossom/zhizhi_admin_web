import type { OptionsRow } from "plus-pro-components";

/**
 * 数字人状态
 * 0 生成中 1 待审核 2 生成失败 3 审批通过 4 作废
 */
export enum DigitalStatus {
  /** 生成中 */
  Generating = 0,
  /** 待审核 */
  UnAudited = 1,
  /** 生成失败 */
  GenerateFailed = 2,
  /** 审批通过 */
  AuditPassed = 3,
  /** 作废 */
  Invalid = 4
}

export const digitalStatusOptions: OptionsRow[] = [
  {
    label: "生成中",
    value: DigitalStatus.Generating,
    type: "primary"
  },
  {
    label: "待审核",
    value: DigitalStatus.UnAudited,
    type: "info"
  },
  {
    label: "生成失败",
    value: DigitalStatus.GenerateFailed,
    type: "danger"
  },
  {
    label: "审批通过",
    value: DigitalStatus.AuditPassed,
    type: "success"
  },
  {
    label: "作废",
    value: DigitalStatus.Invalid,
    type: "danger"
  }
];

/**
 * 数字人邀请审核状态
 * "pending", "approved", "declined"
 */
export enum DigitalInviteStatus {
  /** 全部 */
  All = "all",
  /** 待审核 */
  Pending = "pending",
  /** 已审核 */
  Approved = "approved",
  /** 已拒绝 */
  Declined = "declined"
}

/**
 * 数字人邀请审核状态类型映射
 */

export const digitalInviteStatusTypeMap: Record<
  DigitalInviteStatus,
  OptionsRow
> = {
  [DigitalInviteStatus.All]: {
    label: "全部",
    value: DigitalInviteStatus.All,
    type: "primary"
  },
  [DigitalInviteStatus.Pending]: {
    label: "待审核",
    value: DigitalInviteStatus.Pending,
    type: "info"
  },
  [DigitalInviteStatus.Approved]: {
    label: "审核通过",
    value: DigitalInviteStatus.Approved,
    type: "success"
  },
  [DigitalInviteStatus.Declined]: {
    label: "审核拒绝",
    value: DigitalInviteStatus.Declined,
    type: "danger"
  }
};

/**
 * 数字人邀请审核状态选项
 */
export const digitalInviteStatusOptions: OptionsRow[] = [
  ...Object.values(digitalInviteStatusTypeMap)
];
