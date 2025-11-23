declare namespace Api.Agent {
  type AgentTypeEnum = import("@/enums/agent").AgentTypeEnum;
  type AgentSexEnum = import("@/enums/agent").AgentSexEnum;
  type AgentStatusEnum = import("@/enums/agent").AgentStatusEnum;
  type GenerateSource = import("@/enums/story").GenerateSource;
  type AgentAuditEnum = import("@/enums/agent").AgentAuditEnum;
  type RecommendStatus = import("@/enums/common").RecommendStatus;
  type AgentWaitingVideoStatusEnum =
    import("@/enums/agent").AgentWaitingVideoStatusEnum;
  type AgentPublishWaitVideoEnum =
    import("@/enums/agent").AgentPublishWaitVideoEnum;

  interface Agent {
    /**
     * 智能体ID
     */
    id: number;
    /**
     * 用户ID
     */
    author_id: string;
    /**
     * 角色智能体类型
     */
    type: AgentTypeEnum;
    /**
     * 名称
     */
    name: string;
    /**
     * 性别
     */
    sex: AgentSexEnum;
    /**
     * 附加数据
     */
    extra: AgentExtra;
    out_extra: {
      agent_video: {
        video_url: string;
      };
      agent_waiting_video: {
        video_url: string;
      };
      /**
       * 变换视频
       */
      agent_transform_video: {
        /** 背景到数字人的变换视频 */
        bg_to_digitalpeople_video: {
          video_url: string;
        };
        /** 数字人到背景的变换视频 */
        digitalpeople_to_bg_video: {
          video_url: string;
        };
      };
      test: {
        video_url: string;
      };
    };
    /**
     * string
     */
    video: string;
    /**
     * 状态
     */
    status: AgentStatusEnum;
    /**
     * 智能体等待视频状态
     */
    wait_video_status: AgentWaitingVideoStatusEnum;
    /**
     * 变换视频状态
     */
    transform_video_status: AgentWaitingVideoStatusEnum;
    /**
     * 发布成数字人状态 1 未发布 2 已发布
     */
    digital_status: number;
    /**
     * string 更新时间
     */
    update_at: string;
    /**
     * 智能体原始ID
     */
    work_id: number;
    /**
     * 任务ID
     */
    task_id: number;

    /** 推荐状态 */
    recommend_status: RecommendStatus;
  }

  interface AgentExtra {
    /** 高阶设定 */
    advanced_settings: {
      /** 世界观 */
      worldview: string;
      /** 对话示例 */
      dialog_example: string;
      /** 人物关系 */
      character_relation: string;
    };
    /** 首次默认使用对话面具 */
    first_dialog_mask: string;
    /** 标签 */
    tags: string[];
    /** 简介 */
    desc: string;
    /** 经典台词 */
    classic_lines: string;
    /** 年龄 */
    age: number;
    /** 身高 */
    height: string;
    /** 生日 */
    birthday: string;
    /** 角色图片 */
    agent_img: {
      /** 头像图 */
      avatar: string;
      /** 形象主图片 */
      portrait: string;
      /** 背景图 */
      background: string;
    };
    /** 数字人图片 */
    digital_human_img: string;
    /** 模式 填写模式 write; 自由提示词模式 prompt; */
    prompt_type: "write" | "prompt";
    /** 提示词模式 */
    prompt_mode: {
      /** 提示词 */
      prompt: string;
    };
    /** 填写模式 */
    write_mode: {
      /** 角色身份 */
      type: string;
      /** 性格 */
      personality: string;
      /** 外貌 */
      appearance: string;
      /** 目标 */
      goal: string;
      /** 背景 */
      background: string;
      /** 语言风格 */
      language_style: string;
      /** 世界观 */
      worldview: string;
    };
    /** 音色 */
    voice_tone: string;
    /** 音色速度 */
    voice_speed: number;
    /** bgm */
    bgm: string;
    /** 开场白 */
    prolog: {
      /** 开场白配置 */
      setting: string;
      /** 开场白回答列表 */
      list: string[];
    };
    /** 追问 */
    question: string;
    /** 用户角色 */
    user_agents: {
      /** 名称 */
      name: string;
      /** 介绍 */
      desc: string;
      /** 形象 */
      img: string;
      /** 头像 */
      avatar: string;
      /** 角色与用户的关系 */
      relation: string;
      /** 用户切换角色后的开场白 */
      change_prolog: string;
      /** 切换角色的回答列表 */
      answers: string[];
      /** 通用好感度 */
      reputation: {
        /** 自称 */
        self_proclaimed: string;
        /** 别人对自己的称呼 */
        other_proclaimed: string;
        /** 好感度设定 true 表示使用默认好感度 false 表示自定义好感度 */
        default_setting: boolean;
        /** 无羁绊设定 */
        unattached: string;
        /** 初始好感度 */
        init_likability: number;
        /** 是否使用通用好感度设置 */
        is_general: boolean;
        /** 好感度1-5设定 */
        likability_setting: string[];
        /** 羁绊关系 */
        bond_relation: {
          /** 羁绊关系 */
          relation: string;
          /** 好感度羁绊值双满设定 true 表示使用默认双满设定 false 表示自定义好感度 */
          default_setting: boolean;
          /** 双满设定 */
          max_level: string;
          /** 自称 */
          self_proclaimed: string;
          /** 别人对自己的称呼 */
          other_proclaimed: string;
        }[];
      };
    }[];
    /** 记忆碎片 */
    memory: {
      /** 名称 */
      name: string;
      /** 内容 */
      content: string;
      /** 轮次 */
      round: number;
      /** 掉落次数 */
      drops_index: number;
    }[];
    /** 好感度 */
    reputation: {
      /** 好感度设定 true 表示使用默认好感度 false 表示自定义好感度 */
      default_setting: boolean;
      /** 无羁绊设定 */
      unattached: string;
      /** 初始好感度 */
      init_likability: number;
      /** 好感度1-5设定 */
      likability_setting: string[];
      /** 自称 */
      self_proclaimed: string;
      /** 别人对自己的称呼 */
      other_proclaimed: string;
      /** 羁绊关系 */
      bond_relation: {
        /** 羁绊关系 */
        relation: string;
        /** 好感度羁绊值双满设定 true 表示使用默认双满设定 false 表示自定义好感度 */
        default_setting: boolean;
        /** 双满设定 */
        max_level: string;
        /** 自称 */
        self_proclaimed: string;
        /** 别人对自己的称呼 */
        other_proclaimed: string;
      }[];
    }[];
    /** 角色群组 */
    group: string;
    /** 等待视频 */
    agent_waiting_video: string;
    /** 角色形象 */
    new_agent_img: Array<{ scene: string; img: string }>;
    /** 智能体模型 */
    agent_model: string;
    /** 角色插画 */
    character_illustration: Array<{ name: string; img: string }>;
  }

  /** 智能体列表参数 */
  type AgentListParams = Api.BasePageParams & {
    source: GenerateSource;
    status: AgentStatusEnum | null;
    agent_id: number;
    name: string;
  };

  /** 智能体列表响应 */
  type AgentListRes = {
    data: Agent[];
    total: number;
  };

  /**
   * 智能体审核参数
   */
  type AgentAuditParams = {
    id: number;
    /** 1 通过 2 拒绝 */
    status: AgentAuditEnum;
  };

  /**
   * 生成角色视频参数
   */
  type AgentGenerateVideoParams = {
    id: Agent.Agent["id"];
  };

  /**
   * 生成等待视频参数
   */
  type AgentGenerateWaitVideoParams = {
    id: Agent.Agent["id"];
  };

  /**
   * 生成变换视频参数
   */
  type AgentGenerateTransformVideoParams = AgentGenerateWaitVideoParams;

  /**
   * 将角色下线参数
   */
  type AgentDeprecateParams = {
    work_id: Agent.Agent["work_id"];
  };

  /**
   * 成功状态下重新生成数字人视频参数
   */
  type AgentReGenerateVideoBySuccessParams = {
    task_id: Agent.Agent["task_id"];
    subtask_types: (
      | "agent_video"
      | "agent_waiting_video"
      | "agent_transform_video"
    )[];
  };

  /**
   * 成功状态下重新生成等待视频参数
   */
  type AgentReGenerateWaitVideoBySuccessParams =
    AgentReGenerateVideoBySuccessParams;

  /**
   * 失败状态下重新生成数字人视频参数
   */
  type AgentReGenerateVideoByFailedParams = {
    task_id: Agent.Agent["task_id"];
  };

  /**
   * 失败状态下重新生成等待视频参数
   */
  type AgentReGenerateWaitVideoByFailedParams = {
    task_id: Agent.Agent["task_id"];
  };

  /**
   * 失败状态下重新生成变换视频参数
   */
  type AgentReGenerateTransformVideoByFailedParams =
    AgentReGenerateWaitVideoByFailedParams;

  /**
   * 下线角色视频参数
   */
  type AgentUnPublishVideoParams = {
    id: Agent.Agent["id"];
  };

  /**
   * 上线、下线等待视频参数
   */
  type AgentPublishOrUnPublishWaitVideoParams = {
    id: Agent.Agent["id"];
    status: AgentPublishWaitVideoEnum;
  };

  /**
   * 上线、下线变换视频参数
   */
  type AgentPublishOrUnPublishTransformVideoParams =
    AgentPublishOrUnPublishWaitVideoParams;

  /**
   * 发布为数字人参数
   */
  type AgentPublishDigitalPersonParams = {
    id: Agent.Agent["id"];
  };

  /**
   * 智能体推荐取消推荐参数
   */
  type AgentChangeRecommendStatusParams = {
    id: Agent.Agent["id"];
    status: RecommendStatus;
  };
}
