import type { OptionsRow } from "plus-pro-components";

/**
 * 状态枚举
 */
export enum Status {
  /** 关闭或禁用 */
  Off = 0,
  /** 开启 */
  On = 1
}

/**
 * 状态描述列表
 */
export const Statuses: OptionsRow[] = [
  { label: "开启", value: Status.On, type: "success" },
  { label: "关闭", value: Status.Off, type: "warning" }
];

/**
 * 上架状态
 */
export enum ShelveStatus {
  /** 下架 */
  Down = 0,
  /** 上架 */
  Up = 1
}

/**
 * 推荐状态
 */
export enum RecommendStatus {
  /** 不推荐 */
  No = 0,
  /** 推荐 */
  Yes = 1
}

export const ShelveStatuses: OptionsRow[] = [
  { label: "上架", value: ShelveStatus.Up, type: "success" },
  { label: "下架", value: ShelveStatus.Down, type: "warning" }
];

export const ShelfStatusMap: Record<ShelveStatus, OptionsRow> = {
  [ShelveStatus.Up]: {
    label: "上架",
    value: ShelveStatus.Up,
    type: "success"
  },
  [ShelveStatus.Down]: {
    label: "下架",
    value: ShelveStatus.Down,
    type: "danger"
  }
};
