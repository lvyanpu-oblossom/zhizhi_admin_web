import type { OptionsRow } from "plus-pro-components";

/**
 * banner类型
 */
export enum BannerTypeEnum {
  /** H5 */
  H5 = 0,
  /** 活动 */
  ACTIVITY = 1
}

/**
 * banner类型映射
 */
export const bannerTypeMap = {
  [BannerTypeEnum.H5]: {
    label: "H5",
    value: BannerTypeEnum.H5
  },
  [BannerTypeEnum.ACTIVITY]: {
    label: "活动",
    value: BannerTypeEnum.ACTIVITY
  }
};

/**
 * banner类型选项
 */
export const bannerTypeOptions: OptionsRow[] = [
  ...Object.values(bannerTypeMap)
];
