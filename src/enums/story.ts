import { cloneDeep } from "@pureadmin/utils";
import type { OptionsRow } from "plus-pro-components";

/**
 * 作品状态
 * 0:未审核 1:机审中 2机审失败 3:机审拒绝 4:机审成功 5:基础审核中 6:基础审核拒绝 7:基础审核通过 8:生成中 9:生成失败 10:生成成功 11：待审核 12：审核通过 13：废弃
 */
export enum StoryStatus {
  /** 未审核 */
  UnAudited = 0,
  /** 机审中 */
  AutoReview = 1,
  /** 机审失败 */
  AutoReviewFailed = 2,
  /** 机审拒绝 */
  AutoReviewRejected = 3,
  /** 机审成功 */
  AutoReviewSuccess = 4,
  /** 基础审核中 */
  UnderBasicReview = 5,
  /** 基础审核拒绝 */
  BasicReviewRejected = 6,
  /** 基础审核通过 */
  BasicReviewSuccess = 7,
  /** 生成中 */
  Generating = 8,
  /** 生成失败 */
  GenerateFailed = 9,
  /** 生成成功 */
  GenerateSuccess = 10,
  /** 待审核 */
  UnderAudit = 11,
  /** 审核通过 */
  AuditSuccess = 12,
  /** 废弃 */
  Abandoned = 13
}

/**
 * 发布作品审核状态列表
 */
export const publishStoryStatusOptions: OptionsRow[] = [
  {
    label: "未审核",
    value: StoryStatus.UnAudited,
    type: "info"
  },
  {
    label: "机审中",
    value: StoryStatus.AutoReview,
    type: "primary"
  },
  {
    label: "机审失败",
    value: StoryStatus.AutoReviewFailed,
    type: "danger"
  },
  {
    label: "机审拒绝",
    value: StoryStatus.AutoReviewRejected,
    type: "danger"
  },
  {
    label: "机审成功",
    value: StoryStatus.AutoReviewSuccess,
    type: "success"
  },
  {
    label: "基础审核中",
    value: StoryStatus.UnderBasicReview,
    type: "warning"
  },
  {
    label: "基础审核拒绝",
    value: StoryStatus.BasicReviewRejected,
    type: "danger"
  },
  {
    label: "基础审核通过",
    value: StoryStatus.BasicReviewSuccess,
    type: "success"
  }
];

/**
 * 生成作品审核状态列表
 */
export const generateStoryStatusOptions: OptionsRow[] = [
  {
    label: "生成中",
    value: StoryStatus.Generating,
    type: "warning"
  },
  {
    label: "生成失败",
    value: StoryStatus.GenerateFailed,
    type: "danger"
  },
  {
    label: "生成成功",
    value: StoryStatus.GenerateSuccess,
    type: "success"
  },
  {
    label: "待审核",
    value: StoryStatus.UnderAudit,
    type: "info"
  },
  {
    label: "审核通过",
    value: StoryStatus.AuditSuccess,
    type: "success"
  },
  {
    label: "废弃",
    value: StoryStatus.Abandoned,
    type: "warning"
  }
];

/**
 * 作品审核状态列表
 */
export const storyStatusOptions: OptionsRow[] = [
  ...publishStoryStatusOptions,
  ...generateStoryStatusOptions
];

/**
 * 作品类型 short - 短篇 /  recreation-二次创作
 */
export enum BookTypeEnum {
  /** 短篇 */
  Short = "short",
  /** 二次创作 */
  Recreation = "recreation"
}

export type BookType = BookTypeEnum.Short | BookTypeEnum.Recreation;

/**
 * 作品标签
 */
export const storyTagOptions: OptionsRow[] = [
  {
    label: "短篇",
    value: "short"
  },
  {
    label: "二次创作",
    value: "recreation"
  }
];

/**
 * 男频标签
 */
export const MALE_DATA = [
  { label: "玄幻", value: "玄幻" },
  { label: "体育", value: "体育" },
  { label: "武侠", value: "武侠" },
  { label: "仙侠", value: "仙侠" },
  { label: "都市", value: "都市" },
  { label: "悬疑", value: "悬疑" },
  { label: "军事", value: "军事" },
  { label: "科幻", value: "科幻" },
  { label: "游戏", value: "游戏" }
];

/**
 * 女频标签
 */
export const FEMALE_DATA = [
  { label: "言情", value: "言情" },
  { label: "仙侠奇缘", value: "仙侠奇缘" },
  { label: "青春", value: "青春" },
  { label: "玄幻", value: "玄幻" },
  { label: "悬疑推理", value: "悬疑推理" },
  { label: "科幻", value: "科幻" },
  { label: "游戏", value: "游戏" },
  { label: "职场", value: "职场" }
];

/**
 * 通用标签
 */
export const GENERAL_DATA = [
  { label: "现实情感", value: "现实情感" },
  { label: "惊悚", value: "惊悚" },
  { label: "脑洞", value: "脑洞" },
  { label: "武侠", value: "武侠" },
  { label: "悬疑推理", value: "悬疑推理" },
  { label: "科幻", value: "科幻" },
  { label: "言情", value: "言情" }
];

/**
 * 故事分类级联数据（中文label和value）
 */
export const STORY_CATEGORY_CASCADE = [
  {
    label: "男频",
    value: "男频",
    children: cloneDeep(MALE_DATA)
  },
  {
    label: "女频",
    value: "女频",
    children: cloneDeep(FEMALE_DATA)
  },
  {
    label: "通用",
    value: "通用",
    children: cloneDeep(GENERAL_DATA)
  }
];

/**
 * 生成列表审核数据来源字段
 * 0:爬取 1:用户上传
 */
export enum GenerateSource {
  /** 爬取 */
  Crawl = 0,
  /** 用户上传 */
  UserUpload = 1
}

/**
 * 生成列表审核数据来源选项
 */
export const generateSourceOptions: OptionsRow[] = [
  {
    label: "爬取",
    value: GenerateSource.Crawl,
    type: "primary"
  },
  {
    label: "用户上传",
    value: GenerateSource.UserUpload,
    type: "info"
  }
];

export const characterIsPublishOptions: OptionsRow[] = [
  {
    label: "已发布",
    value: true,
    type: "success"
  },
  {
    label: "未发布",
    value: false,
    type: "info"
  }
];

/**
 * 发布更改类型
 */
export type PublishChangeType = "typos" | "details" | "plot" | "other";

/**
 * 发布更改类型选项
 */
export const publishChangeTypeOptions: OptionsRow[] = [
  {
    label: "仅修正错别字、标点、语句不通",
    value: "typos"
  },
  {
    label: "修改剧情细节（如补充配角心理活动，但不影响主线）",
    value: "details"
  },
  {
    label: "调整人设/剧情走向（如主角从善良变反派）",
    value: "plot"
  },
  {
    label: "其他",
    value: "other"
  }
];

/**
 * 发布更改类型描述
 */
export const publishChangeTypeDesc: Record<PublishChangeType, string> = {
  typos: "仅修正错别字、标点、语句不通",
  details: "修改剧情细节（如补充配角心理活动，但不影响主线）",
  plot: "调整人设/剧情走向（如主角从善良变反派）",
  other: "其他"
};

/**
 * 小改动
 */
export const publishSmallChangeOptions: readonly PublishChangeType[] = [
  "typos",
  "details",
  "plot",
  "other"
];
