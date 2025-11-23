import type { OptionsRow } from "plus-pro-components";

/**
 * 活动上架状态枚举
 */
export enum ActivityShelfStatusEnum {
  /** 上架 */
  ON = "active",
  /** 下架 */
  OFF = "inactive"
}

/**
 * 活动上架状态枚举映射
 */
export const ActivityShelfStatusMap: Record<
  ActivityShelfStatusEnum,
  OptionsRow
> = {
  [ActivityShelfStatusEnum.ON]: {
    label: "上架",
    value: ActivityShelfStatusEnum.ON,
    type: "success"
  },
  [ActivityShelfStatusEnum.OFF]: {
    label: "下架",
    value: ActivityShelfStatusEnum.OFF,
    type: "danger"
  }
};

/**
 * 活动上架状态枚举选项
 */
export const ActivityShelfStatusOptions: OptionsRow[] = [
  {
    label: "全部",
    value: "all"
  },
  ...Object.values(ActivityShelfStatusMap)
];

/**
 * 活动内容类型枚举
 */
export enum ActivityContentTypeEnum {
  /** 小说 */
  STORY = "story",
  /** 角色 */
  CHARACTER = "character"
  /** 角色智能体 */
  // AGENT = "agent"
}

/**
 * 活动内容类型枚举映射
 */
export const activityContentTypeMap: Record<
  ActivityContentTypeEnum,
  OptionsRow
> = {
  [ActivityContentTypeEnum.STORY]: {
    label: "小说",
    value: ActivityContentTypeEnum.STORY
  },
  [ActivityContentTypeEnum.CHARACTER]: {
    label: "角色",
    value: ActivityContentTypeEnum.CHARACTER
  }
  // [ActivityContentTypeEnum.AGENT]: {
  //   label: "角色智能体",
  //   value: ActivityContentTypeEnum.AGENT
  // }
};

/**
 * 活动内容类型枚举选项
 */
export const activityContentTypeOptions: OptionsRow[] = [
  {
    label: "全部",
    value: ""
  },
  ...Object.values(activityContentTypeMap)
];
