import type { OptionsRow } from "plus-pro-components";

/**
 * 状态： 初始状态=0; 待审核=1; 审核拒绝=2; 审核通过=3; 视频生成中=4; 视频生成失败=5; 视频生成完成=6; 视频已上线=7; 视频已下线=8
 */
export enum AgentStatusEnum {
  /** 初始状态 */
  Initial = 0,
  /** 待审核 */
  UnderAudit = 1,
  /** 审核拒绝 */
  AuditFailed = 2,
  /** 审核通过 */
  AuditSuccess = 3,
  /** 视频生成中 */
  GeneratingVideo = 4,
  /** 视频生成失败 */
  GenerateVideoFailed = 5,
  /** 视频生成完成 */
  GenerateVideoSuccess = 6,
  /** 视频已上线 */
  videoPublished = 7,
  /** 视频已下线 */
  videoDeprecated = 8
}

/**
 * 智能体状态映射
 */
export const agentStatusMap: Record<AgentStatusEnum, OptionsRow> = {
  [AgentStatusEnum.Initial]: {
    label: "初始状态",
    value: AgentStatusEnum.Initial,
    type: "info"
  },
  [AgentStatusEnum.UnderAudit]: {
    label: "待审核",
    value: AgentStatusEnum.UnderAudit,
    type: "info"
  },
  [AgentStatusEnum.AuditFailed]: {
    label: "审核拒绝",
    value: AgentStatusEnum.AuditFailed,
    type: "danger"
  },
  [AgentStatusEnum.AuditSuccess]: {
    label: "审核通过",
    value: AgentStatusEnum.AuditSuccess,
    type: "success"
  },
  [AgentStatusEnum.GeneratingVideo]: {
    label: "视频生成中",
    value: AgentStatusEnum.GeneratingVideo,
    type: "warning"
  },
  [AgentStatusEnum.GenerateVideoFailed]: {
    label: "视频生成失败",
    value: AgentStatusEnum.GenerateVideoFailed,
    type: "danger"
  },
  [AgentStatusEnum.GenerateVideoSuccess]: {
    label: "视频生成完成",
    value: AgentStatusEnum.GenerateVideoSuccess,
    type: "success"
  },
  [AgentStatusEnum.videoPublished]: {
    label: "视频已上线",
    value: AgentStatusEnum.videoPublished,
    type: "success"
  },
  [AgentStatusEnum.videoDeprecated]: {
    label: "视频已下线",
    value: AgentStatusEnum.videoDeprecated,
    type: "danger"
  }
};

/**
 * 智能体状态枚举选项
 */
export const agentStatusOptions: OptionsRow[] = [
  ...Object.values(agentStatusMap)
];

/**
 * 智能体类型枚举
 * original 原创；fanfic 同人；unoriginal 非原创
 */
export enum AgentTypeEnum {
  /** 原创 */
  ORIGINAL = "original",
  /** 同人 */
  FANFIC = "fanfic",
  /** 非原创 */
  UNORIGINAL = "unoriginal"
}

/**
 * 智能体类型枚举映射
 */
export const agentTypeMap: Record<AgentTypeEnum, OptionsRow> = {
  [AgentTypeEnum.ORIGINAL]: {
    label: "原创",
    value: AgentTypeEnum.ORIGINAL
  },
  [AgentTypeEnum.FANFIC]: {
    label: "同人",
    value: AgentTypeEnum.FANFIC
  },
  [AgentTypeEnum.UNORIGINAL]: {
    label: "非原创",
    value: AgentTypeEnum.UNORIGINAL
  }
};

/**
 * 智能体类型枚举选项
 */
export const agentTypeOptions: OptionsRow[] = [
  {
    label: "全部",
    value: 0
  },
  ...Object.values(agentTypeMap)
];

/**
 * 性别枚举
 */
export enum AgentSexEnum {
  /** 男 */
  MALE = "male",
  /** 女 */
  FEMALE = "female",
  /** 其他 */
  OTHER = "other"
}

/**
 * 性别枚举映射
 */
export const agentSexMap: Record<AgentSexEnum, OptionsRow> = {
  [AgentSexEnum.MALE]: {
    label: "男",
    value: AgentSexEnum.MALE
  },
  [AgentSexEnum.FEMALE]: {
    label: "女",
    value: AgentSexEnum.FEMALE
  },
  [AgentSexEnum.OTHER]: {
    label: "其他",
    value: AgentSexEnum.OTHER
  }
};

/**
 * 性别枚举选项
 */
export const agentSexOptions: OptionsRow[] = [
  {
    label: "全部",
    value: 0
  },
  ...Object.values(agentSexMap)
];

/**
 * 追问方向映射
 */
export const agentQuestionMap: Record<number, string> = {
  1: "回忆共鸣：抓取之前聊的比较多的内容",
  2: "日常分享：在相应的时间点表达关心",
  3: "未来期待：邀请一起参与某个活动or玩某个sku",
  4: "幽默表达：用幽默的方式表达思念"
};

/**
 * 审核通过、拒绝
 */
export enum AgentAuditEnum {
  /** 审核通过 */
  Pass = 1,
  /** 审核拒绝 */
  Reject = 2
}

/**
 * 数字人状态
 */
export enum AgentDigitalStatusEnum {
  /** 未发布 */
  Unpublished = 1,
  /** 已发布 */
  Published = 2
}

/**
 * 智能体等待视频状态枚举
 * 0待生成 1生成中 2成功 3失败 4上线 5下线
 */
export enum AgentWaitingVideoStatusEnum {
  /** 待生成 */
  UnGenerated = 0,
  /** 生成中 */
  Generating = 1,
  /** 已生成 */
  Generated = 2,
  /** 生成失败 */
  GenerateFailed = 3,
  /** 上线 */
  Published = 4,
  /** 下线 */
  Deprecated = 5
}

export const agentWaitingVideoStatusMap: Record<
  AgentWaitingVideoStatusEnum,
  OptionsRow
> = {
  [AgentWaitingVideoStatusEnum.UnGenerated]: {
    label: "待生成",
    value: AgentWaitingVideoStatusEnum.UnGenerated,
    type: "info"
  },
  [AgentWaitingVideoStatusEnum.Generating]: {
    label: "生成中",
    value: AgentWaitingVideoStatusEnum.Generating,
    type: "warning"
  },
  [AgentWaitingVideoStatusEnum.Generated]: {
    label: "已生成",
    value: AgentWaitingVideoStatusEnum.Generated,
    type: "success"
  },
  [AgentWaitingVideoStatusEnum.GenerateFailed]: {
    label: "生成失败",
    value: AgentWaitingVideoStatusEnum.GenerateFailed,
    type: "danger"
  },
  [AgentWaitingVideoStatusEnum.Published]: {
    label: "已上线",
    value: AgentWaitingVideoStatusEnum.Published,
    type: "success"
  },
  [AgentWaitingVideoStatusEnum.Deprecated]: {
    label: "已下线",
    value: AgentWaitingVideoStatusEnum.Deprecated,
    type: "danger"
  }
};
/**
 * 上线、下线等待视频枚举
 */
export enum AgentPublishWaitVideoEnum {
  /** 上线 */
  Publish = 1,
  /** 下线 */
  UnPublish = 2
}
