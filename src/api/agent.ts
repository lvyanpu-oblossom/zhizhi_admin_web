import { http } from "@/utils/http";

// import {
//   AgentDigitalStatusEnum,
//   AgentSexEnum,
//   AgentStatusEnum,
//   AgentTypeEnum
// } from "@/enums/agent";

/**
 * 获取智能体列表
 */
export const apiAgentList = (params: Api.Agent.AgentListParams) => {
  return http.request<Api.BaseResponse<Api.Agent.AgentListRes>>(
    "get",
    `/api/agent/list`,
    {
      params
    }
  );
  /**
   * 模拟数据
   */
  // console.log(params);
  // return new Promise<Api.BaseResponse<Api.Agent.AgentListRes>>(resolve => {
  //   setTimeout(() => {
  //     resolve({
  //       success: true,
  //       data: {
  //         data: [
  //           {
  //             id: 13,
  //             author_id: "13",
  //             digital_status: AgentDigitalStatusEnum.Published,
  //             status: AgentStatusEnum.videoDeprecated,
  //             update_at: "2023-08-10 10:00:00",
  //             video: "",
  //             name: "萧炎",
  //             type: AgentTypeEnum.UNORIGINAL,
  //             sex: AgentSexEnum.MALE,
  //             work_id: 13,
  //             task_id: 13,
  //             extra: {
  //               agent_img: {
  //                 avatar:
  //                   "/test/digital_human_custom/799232ae3a4549649c19a2d7c4caa998.png",
  //                 background:
  //                   "/test/digital_human_custom/9c58eace3bfe4388a82df00d5d0e0f67.png",
  //                 portrait:
  //                   "/test/digital_human_custom/28dc13d48ca2493b9f762a3113f3a360.png"
  //               },
  //               bgm: "Battle Ready",
  //               desc: "斗气修炼者、炎族后裔。结局时已突破斗帝境界",
  //               memory: [
  //                 {
  //                   content: "家族骄傲",
  //                   name: "萧炎10岁",
  //                   round: 1
  //                 },
  //                 {
  //                   content: "消失的斗气",
  //                   name: "成人礼",
  //                   round: 2
  //                 }
  //               ],
  //               prolog: {
  //                 list: ["会", "不会", "什么是斗气"],
  //                 setting: "你会斗气吗？"
  //               },
  //               prompt_mode: {
  //                 prompt:
  //                   "角色姓名（必填）：请确定角色的具体姓名，姓名需要贴合角色的整体设定\n\角色身份\n\n年龄：说明角色的年龄，这有助于体现角色的人生阅历和状态\n\n性别：指出角色的性别，这会在一定程度上影响角色的行为模式和社会角色\n\n性格特点（必填）：详细描述角色的性格，包括其待人接物的态度、情绪表现、行为倾向等，如豪爽大方、敏感多疑、坚韧不拔等\n\n外表描述：对角色的外貌进行细致刻画，包括身高、体型、面部特征、发型、穿着打扮等，让角色形象跃然纸上\n\n角色介绍：讲述角色的成长历程、家庭状况、教育经历、重要人生事件等，以此解释角色性格和行为的根源\n\n角色背景：阐述角色背景\n\n语言风格：包括高冷语气、说话习惯\n\n世界观：包括角色所处世界环境等"
  //               },
  //               prompt_type: "write",
  //               question: "4",
  //               reputation: [
  //                 {
  //                   emotion: "初识，放下戒备",
  //                   percent: 10
  //                 },
  //                 {
  //                   emotion: "成为朋友",
  //                   percent: 50
  //                 }
  //               ],
  //               tags: [
  //                 "男性人物角色",
  //                 "暖男",
  //                 "高冷",
  //                 "霸总",
  //                 "老干部",
  //                 "腹黑"
  //               ],
  //               user_agents: [
  //                 {
  //                   answers: ["你最近怎么样", "你还好吗", "你什么级别了"],
  //                   desc: "萧炎的父亲是 萧战 ，他是《斗破苍穹》中乌坦城萧家的现任族长，也是萧炎成长过程中最重要的亲人之一。以下是关于他的",
  //                   img: "/test/digital_human_custom/040ede1659c548f0ad13978892043aee.png",
  //                   name: "萧战",
  //                   relation: "父子"
  //                 }
  //               ],
  //               voice_speed: 1.5,
  //               voice_tone: "man_270",
  //               write_mode: {
  //                 age: 15,
  //                 appearance:
  //                   "身材修长，面容俊朗，眼神深邃且蕴含着坚毅。前期因斗气尽失略显憔悴，后期随着实力提升，气质愈发沉稳，周身常环绕着异火的淡淡光晕。",
  //                 background:
  //                   "出生于加玛帝国乌坦城萧家，原本是家族百年难遇的斗气修炼天才，11岁便突破至斗者境界，被视为萧家未来的希望。然而12岁时，斗气突然消失，修为不进反退，从此沦为家族笑柄，甚至被未婚妻纳兰嫣然上门退婚，受尽屈辱。",
  //                 goal: "突破斗帝",
  //                 language_style:
  //                   "前期略显稚嫩，经历挫折后逐渐成熟稳重，说话简洁有力，语气中常带着自信和从容；对朋友温和，对敌人则带有压迫感。",
  //                 personality:
  //                   "坚韧不拔、重情重义、恩怨分明、有担当。从“天才”到“废柴”的落差并未磨灭其意志，反而激发了更强烈的抗争精神；对待朋友和亲人极为珍视，愿为保护他们付出一切；面对敌人则毫不留情，却也有底线和原则。",
  //                 type: "人类",
  //                 worldview:
  //                   "身处斗气大陆，这是一个以斗气修炼为主的世界，强者为尊。大陆上存在着各种势力（如宗门、家族、帝国），也有神秘的异火、丹药、斗技等元素。萧炎的成长历程，正是在这样一个弱肉强食的世界中，凭借自身努力和机遇，从低谷走向巅峰的传奇故事。"
  //               }
  //             }
  //           }
  //         ],
  //         total: 0
  //       },
  //       msg: "success"
  //     });
  //   }, 1000);
  // });
};

/**
 * 审核角色智能体
 */
export const apiAgentAudit = (data: Api.Agent.AgentAuditParams) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/review`,
    {
      data
    }
  );
};

/**
 * 生成角色视频
 */
export const apiAgentGenerateVideo = (
  data: Api.Agent.AgentGenerateVideoParams
) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/gen_video`,
    {
      data
    }
  );
};

/**
 * 生成等待视频
 */
export const apiAgentGenerateWaitVideo = (
  data: Api.Agent.AgentGenerateWaitVideoParams
) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/waitvideo/gen`
  );
};

/**
 * 生成变换视频
 */
export const apiAgentGenerateTransformVideo = (
  data: Api.Agent.AgentGenerateTransformVideoParams
) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/transformvideo/gen`
  );
};

/**
 * 审核上线数字人视频
 */
export const apiAgentAuditVideo = (data: Api.Agent.AgentAuditParams) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/video/review`,
    {
      data
    }
  );
};

/**
 * 下线角色视频
 */
export const apiUnPublishVideo = (
  data: Api.Agent.AgentUnPublishVideoParams
) => {
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${data.id}/video/unpublish`
  );
};

/**
 * 上线、下线等待视频
 */
export const apiAgentPublishWaitVideo = (
  data: Api.Agent.AgentPublishOrUnPublishWaitVideoParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${id}/waitvideo/status`,
    {
      data: rest
    }
  );
};

/**
 * 上线、下线变换视频
 */
export const apiAgentPublishTransformVideo = (
  data: Api.Agent.AgentPublishOrUnPublishTransformVideoParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${id}/transformvideo/status`,
    {
      data: rest
    }
  );
};

/**
 * 将角色下线
 */
export const apiAgentDeprecate = (data: Api.Agent.AgentDeprecateParams) => {
  return http.request<Api.BaseResponse<any>>(
    "delete",
    `/api/agent/${data.work_id}`
  );
};

/**
 * 成功状态下重新生成数字人视频
 */
export const apiReGenerateVideoBySuccess = (
  data: Api.Agent.AgentReGenerateVideoBySuccessParams
) => {
  const { task_id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/agent/reopen/${task_id}`,
    {
      data: rest
    }
  );
};

/**
 * 失败状态下重新生成数字人视频
 */
export const apiReGenerateVideoByFailed = (
  data: Api.Agent.AgentReGenerateVideoByFailedParams
) => {
  const { task_id } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/agent/retry/${task_id}`
  );
};

/**
 * 失败状态下重新生成等待视频
 */
export const apiReGenerateWaitVideoByFailed = (
  data: Api.Agent.AgentReGenerateWaitVideoByFailedParams
) => {
  const { task_id } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/agent/retry_waitvideo/${task_id}`
  );
};

/**
 * 失败状态下重新生成变换视频
 */
export const apiReGenerateTransformVideoByFailed = (
  data: Api.Agent.AgentReGenerateTransformVideoByFailedParams
) => {
  const { task_id } = data;
  return http.request<Api.BaseResponse<any>>(
    "patch",
    `/api/agent/retry_transformvideo/${task_id}`
  );
};

/**
 * 发布为数字人
 */
export const apiPublishDigitalPerson = (
  data: Api.Agent.AgentPublishDigitalPersonParams
) => {
  const { id } = data;
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/agent/${id}/digital/publish`
  );
};

/**
 * 智能体推荐取消推荐
 */
export const apiAgentChangeRecommendStatus = (
  data: Api.Agent.AgentChangeRecommendStatusParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/agent/recommend/${id}`,
    {
      data: rest
    }
  );
};

/**
 * 获取AgentSimple列表
 */
export const apiGetAgentSimpleList = (
  params: Api.Agent.GetAgentSimpleListReq
) => {
  //return http.echoRequest<Api.BaseResponse<Api.Agent.GetAgentSimpleListResp>>(
  return http.request<Api.BaseResponse<Api.Agent.GetAgentSimpleListResp>>(
    "get",
    `/api/agent/simplelist`,
    {
      params
    }
  );
};
