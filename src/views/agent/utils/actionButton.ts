import {
  AgentDigitalStatusEnum,
  AgentStatusEnum,
  AgentWaitingVideoStatusEnum
} from "@/enums/agent";
import { type ActionBarProps, useTable } from "plus-pro-components";
import type { TableItemType } from "./type";
import { RecommendStatus } from "@/enums/common";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "审核角色智能体",
      code: "audit",
      props: { type: "primary" },
      show(row: TableItemType) {
        return row.status === AgentStatusEnum.UnderAudit;
      }
    },
    {
      text: "将角色下线",
      code: "deprecate",
      confirm: {
        message: "确认将该角色下线吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row: TableItemType) {
        const showStatusList = [
          AgentStatusEnum.AuditSuccess,
          AgentStatusEnum.GeneratingVideo,
          AgentStatusEnum.GenerateVideoFailed,
          AgentStatusEnum.GenerateVideoSuccess,
          AgentStatusEnum.videoPublished,
          AgentStatusEnum.videoDeprecated
        ];
        return showStatusList.includes(row.status);
      }
    },
    {
      text: "生成数字人视频",
      code: "generateVideo",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentStatusEnum.AuditSuccess];
        return showStatusList.includes(row.status);
      }
    },
    {
      text: "生成背景视频",
      code: "generateWaitVideo",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.UnGenerated];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.wait_video_status)
        );
      }
    },
    {
      text: "生成变换视频",
      code: "generateTransformVideo",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.UnGenerated];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.transform_video_status)
        );
      }
    },
    {
      text: "重新生成数字人视频",
      code: "reGenerateVideoBySuccess",
      confirm: {
        message: "确认重新生成数字人视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentStatusEnum.GenerateVideoSuccess];
        return showStatusList.includes(row.status);
      }
    },
    {
      text: "重新生成背景视频",
      code: "reGenerateWaitVideoBySuccess",
      confirm: {
        message: "确认重新生成背景视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.Generated];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.wait_video_status)
        );
      }
    },
    {
      text: "重新生成变换视频",
      code: "reGenerateTransformVideoBySuccess",
      confirm: {
        message: "确认重新生成该变换视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.Generated];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.transform_video_status)
        );
      }
    },
    {
      text: "重新生成数字人视频",
      code: "reGenerateVideoByFailed",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentStatusEnum.GenerateVideoFailed];
        return showStatusList.includes(row.status);
      }
    },
    {
      text: "重新生成背景视频",
      code: "reGenerateWaitVideoByFailed",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.GenerateFailed];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.wait_video_status)
        );
      }
    },
    {
      text: "重新生成变换视频",
      code: "reGenerateTransformVideoByFailed",
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.GenerateFailed];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.transform_video_status)
        );
      }
    },
    {
      text: "审核上线数字人视频",
      code: "publishVideo",
      confirm: {
        message: "确认审核上线该数字人视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "success" },
      show(row: TableItemType) {
        let videoUrl = "";
        if (
          row.out_extra &&
          row.out_extra.agent_video &&
          row.out_extra.agent_video.video_url
        ) {
          videoUrl = row.out_extra.agent_video.video_url;
        }
        const showStatusList = [AgentStatusEnum.GenerateVideoSuccess];
        return (
          showStatusList.includes(row.status) ||
          (videoUrl != "" && row.status === AgentStatusEnum.AuditSuccess)
        );
      }
    },
    {
      text: "上线背景视频",
      code: "publishWaitVideo",
      confirm: {
        message: "确认上线该背景视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "success" },
      show(row: TableItemType) {
        const showStatusList = [
          AgentWaitingVideoStatusEnum.Generated,
          AgentWaitingVideoStatusEnum.Deprecated
        ];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.wait_video_status)
        );
      }
    },
    {
      text: "上线变换视频",
      code: "publishTransformVideo",
      confirm: {
        message: "确认上线该变换视频吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "success" },
      show(row: TableItemType) {
        const showStatusList = [
          AgentWaitingVideoStatusEnum.Generated,
          AgentWaitingVideoStatusEnum.Deprecated
        ];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.transform_video_status)
        );
      }
    },
    {
      text: "将数字人视频下线",
      code: "deprecateVideo",
      confirm: {
        message: "确认将该数字人视频下线吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row: TableItemType) {
        const showStatusList = [AgentStatusEnum.videoPublished];
        return showStatusList.includes(row.status);
      }
    },
    {
      text: "下线背景视频",
      code: "unPublishWaitVideo",
      confirm: {
        message: "确认将该背景视频下线吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.Published];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.wait_video_status)
        );
      }
    },
    {
      text: "下线变换视频",
      code: "unPublishTransformVideo",
      confirm: {
        message: "确认将该变换视频下线吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row: TableItemType) {
        const showStatusList = [AgentWaitingVideoStatusEnum.Published];
        return (
          row.status >= AgentStatusEnum.AuditSuccess &&
          showStatusList.includes(row.transform_video_status)
        );
      }
    },
    {
      text: "发布为数字人",
      code: "publishDigitalPerson",
      confirm: {
        message: "确认发布为数字人吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row: TableItemType) {
        const showStatusList = [
          AgentStatusEnum.GenerateVideoSuccess,
          AgentStatusEnum.videoPublished
        ];
        return (
          showStatusList.includes(row.status) &&
          row.digital_status === AgentDigitalStatusEnum.Unpublished
        );
      }
    },
    {
      text: "已发布成数字人",
      code: "digitalPersonPublished",
      props: { type: "info", disabled: true },
      show(row: TableItemType) {
        const showStatusList = [
          AgentStatusEnum.GenerateVideoSuccess,
          AgentStatusEnum.videoPublished
        ];
        return (
          showStatusList.includes(row.status) &&
          row.digital_status === AgentDigitalStatusEnum.Published
        );
      }
    },
    {
      text: "推荐",
      code: "recommend",
      confirm: {
        message: "确认将此智能体设置为推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row: TableItemType) {
        return (
          Number(row.work_id) > 0 && row.recommend_status === RecommendStatus.No
        );
      }
    },
    {
      text: "取消推荐",
      code: "cancelRecommend",
      confirm: {
        message: "确认将此智能体取消推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row: TableItemType) {
        return (
          Number(row.work_id) > 0 &&
          row.recommend_status === RecommendStatus.Yes
        );
      }
    }
  ];

  /**
   * 操作栏配置
   */
  const actionBarConfig: ActionBarProps = {
    buttons: buttons.value,
    actionBarTableColumnProps: {
      align: "center"
    },
    width: 240,
    showNumber: 2,
    showLimitIncludeMore: true
  };

  return {
    buttons,
    actionBarConfig
  };
};

export default useActionButton;
