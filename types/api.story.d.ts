declare namespace Api.Story {
  type StoryStatus = import("@/enums/story").StoryStatus;
  type BookType = import("@/enums/story").BookType;
  type GenerateSource = import("@/enums/story").GenerateSource;
  type PublishChangeType = import("@/enums/story").PublishChangeType;
  type ShelveStatus = import("@/enums/common").ShelveStatus;
  type RecommendStatus = import("@/enums/common").RecommendStatus;

  namespace Panda {
    interface Story {
      /** 状态 */
      status: StoryStatus;
      /** 作品ID */
      id: string;
      /** 作品名称 */
      name: string;
      /** 作品类型 */
      book_type: BookType;
      /** 封面 */
      cover: string;
      /** 标签 */
      tags: string[];
      /** 作者 */
      author: string;
      /** 作者ID */
      author_id: string;
      /** 提交时间 */
      created_at: string;
      /** 更新时间 */
      updated_at: string;
      /** 备注 */
      comments: string;
      /** 作品源id */
      origin_book_id: number;
      /** 数据来源 */
      source: GenerateSource;
      /** 附加信息 */
      extra: extraType;
      /** 任务id */
      story_task_id: number;
      /** 发布改动类型 */
      publish_change_type: PublishChangeType | "";
      /** 发布改动类型描述 */
      publish_change_desc: string;
      /** 工作id */
      work_id: number;
      /** 上下架状态 */
      shelve_status: ShelveStatus;
      /** 推荐状态 */
      recommend_status: RecommendStatus;
    }

    interface extraType {
      /** 封面 */
      story_cover: {
        portrait: string;
      };
      /** 角色列表对应音频 */
      character_timbre: {
        timbres: {
          [k: string]: {
            matched_voice: {
              // 前端拼接规则
              // "https://zhizhi-public.oss-cn-beijing.aliyuncs.com/character_timbres " + ""man_271" + ".mp3"
              user: string; // y音色代表的人物
            };
          };
        };
      };
      /** 角色列表对应形象 */
      character_avatars: {
        characters: {
          [k: string]: {
            /** 角色形象 */
            portrait: string;
            /** 角色背景图 */
            background: string;
            /** 角色背景故事 */
            avatar: string;
          };
        };
      };
      /** 前言 */
      story_foreword: {
        foreword: {
          cn: string; // 取前言内容
        };
      };
      /** 前言视频 */
      story_foreword_video: {
        /** 介绍视频的url */
        video: string;
      };
      // 	角色列表
      story_extraction: {
        character_settings: {
          name: string;
          role: string;
          // 每个角色的信息取 stages[0]里的数据
          stages: [
            {
              /** 角色发布状态 */
              is_publish: boolean;
              //年龄
              age: string;
              // 外貌
              appearances: string;
              // 穿着打扮
              attire: string;
              // 背景故事
              backgrounds: string;
              // 性别
              gender: string;
              // 开场白
              greeting_content: string;
              // 语言风格
              language_style: string;
              // 姓名
              name: string;
              // 职业/身份
              occupation_identity: string;
              // 核心标签
              personality_tags: string;
              section: string;
              // 种族
              species: string;
              // 音色
              vocal_timbre: string;
              // 角色id
              character_id: number | string;
            }
          ];
        }[];
      };
    }

    /**
     * 获取熊猫写作审核列表请求参数
     */
    type GetPandaPublishStoriesParams = Api.BasePageParams & {
      /** 状态 逗号拼接 */
      status: string;
      /** 内容类型 */
      book_type?: BookType;
      /** 内容标签 */
      tags?: string;
      /** 用户ID */
      author_id?: string;
      /** 内容ID */
      id?: string;
      /** 上传类别 */
      publish_change_type?: string;
      /**  列表类型 0 熊猫作品审核列表 1 作品生成审核列表 */
      list_type: number;
      /** 来源 */
      source?: GenerateSource;
      /** 作品名称 */
      name?: string;
      /** 上传类别 */
      had_published?: 1 | 2;
    };

    /**
     * 获取熊猫写作审核列表返回
     */
    type GetPandaPublishStoriesRes = {
      total: number;
      data: Story[];
      /** 作品总数  */
      total_count: number;
      /** 审核通过数 */
      approved_count: number;
      /** 审核拒绝数 */
      rejected_count: number;
      /** 待审核数 */
      pending_count: number;
      /** 废弃数 */
      deprecated_count: number;
    };

    /**
     * 审核熊猫写作请求参数
     */
    type ReviewPandaPublishStoryParams = Pick<
      Story,
      "tags" | "comments" | "book_type" | "origin_book_id"
    > & {
      status: number;
    };

    /**
     * 更新小说状态请求参数
     */
    type UpdateStoryStatusParams = Pick<Story, "id" | "status">;

    /**
     * 生成成功时重新生成请求参数
     */
    type RegenrateBySuccessParams = Pick<Story, "story_task_id"> & {
      subtask_types: string[];
    };

    /**
     * 生成失败时重新生成请求参数
     */
    type RegenrateByFailedParams = Pick<Story, "story_task_id">;

    /**
     * 查看原文请求参数
     */
    type GetStoryContentParams = Pick<Story, "id">;

    /**
     * 查看原文返回
     */
    type GetStoryContentRes = {
      /** 作品标题 */
      name: string;
      /** 章节列表 */
      chapters: {
        /** 章节标题 */
        title: string;
        /** 章节内容 */
        content: string;
      }[];
    };

    /**
     * 上架下架请求参数
     */
    type StoryShelveUpOrDownParams = Pick<Story, "id"> & {
      status: ShelveStatus;
    };

    /** 推荐取消推荐请求参数 */
    type StoryChangeRecommendStatusParams = Pick<Story, "id"> & {
      status: RecommendStatus;
    };
  }

  namespace Digital {
    type DigitalStatus = import("@/enums/digital").DigitalStatus;
    interface Digital {
      /** 所属作品id */
      story_id: number | string;
      /** 智能体ID */
      agent_id: number;
      /** 角色id */
      id: number | string;
      /** 角色名 （数据库name字段） */
      character_name: string;
      /** 数据来源 */
      source: string;
      /** 状态 0 生成中 1 待审核 2 生成失败 3 审批通过 4 作废 */
      status: DigitalStatus;
      /** 音频 */
      audio: string;
      /** 形象 */
      image: string;
      /** 审核时间 */
      review_time: string;
      /** 后端暂不处理  前端写死-- */
      reviewer: string;
      /** 数字人id */
      digital_id: number | string;
      /** 工作id */
      work_id: number;
      /** 上下架状态 */
      shelve_status: ShelveStatus;
      /** 推荐状态 */
      recommend_status: RecommendStatus;
      /** 模型 */
      model: string;
    }

    /**
     * 数字人列表请求参数
     */
    type DigitalListParams = Api.BasePageParams & {
      status?: string;
      source?: GenerateSource;
      name?: string;
    };

    /**
     * 数字人列表返回
     */
    type DigitalListRes = {
      total: number;
      data: Digital[];
      /** 审核通过总数  */
      approved_count: number;
      /** 待审核数 */
      pending_count: number;
      /** 废弃数 */
      deprecated_count: number;
    };

    /**
     * 发布为数字人请求参数
     */
    type PublishDigitalParams = Pick<
      Digital,
      "story_id" | "character_name" | "audio" | "image"
    > & {
      story_name: string;
      character_id: number | string;
    };

    /**
     * 数字人审核通过 / 作废请求参数
     */
    type UpdateDigitalStatusParams = Pick<Digital, "id" | "status">;

    /**
     * 数字人重新生成请求参数
     */
    type RegenerateDigitalParams = Pick<Digital, "id">;

    /**
     * 上架下架请求参数
     */
    type DigitalShelveUpOrDownParams = Pick<Digital, "id"> & {
      status: ShelveStatus;
    };

    /** 推荐取消推荐请求参数 */
    type DigitalChangeRecommendStatusParams = Pick<Digital, "id"> & {
      status: RecommendStatus;
    };
  }
}
