import {
  AgentAuditEnum,
  AgentStatusEnum,
  agentStatusMap,
  agentWaitingVideoStatusMap
} from "@/enums/agent";
import { ElImage } from "element-plus";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import ReCollapseText from "@/components/ReCollapseText/index.vue";
import type { TableItemType } from "./type";
import { addDialog, closeDialog } from "@/components/ReDialog";
import AgentInfo from "../components/AgentInfo/index.vue";
import { apiAgentAudit } from "@/api/agent";
import { message } from "@/utils/message";
import { utcToCst } from "@/utils/date";

const useAdminTable = () => {
  /** 是否切换中 */
  const switching = ref(false);

  /**
   * 审核按钮loading
   */
  const btnLoading = ref(false);

  /**
   * 查看视频
   */
  const showVideoDialog = (videoUrl: string) => {
    const fullUrl = import.meta.env.VITE_OSS_DOMAIN + videoUrl;
    addDialog({
      title: "查看视频",
      width: "900px",
      contentRenderer() {
        return (
          <div class="mb-2 w-full h-[500px]">
            <video
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
              autoPlay
              src={fullUrl}
              controls
            />
          </div>
        );
      },
      hideFooter: true
    });
  };

  /**
   * 显示详情
   */
  const handleShowInfo = ({
    action,
    row,
    successFn
  }: {
    action: "view" | "audit";
    row: TableItemType;
    successFn?: () => void;
  }) => {
    addDialog({
      title: "角色详情",
      width: "80%",
      alignCenter: true,
      contentRenderer() {
        return <AgentInfo info={row} />;
      },
      footerRenderer({ options, index }) {
        /**
         * 审核通过、拒绝
         */
        const handleAudit = async (
          row: TableItemType,
          status: AgentAuditEnum
        ) => {
          try {
            btnLoading.value = true;
            const { success } = await apiAgentAudit({
              id: row.id,
              status
            });
            if (success) {
              message("操作成功", {
                type: "success"
              });
              successFn && successFn();
            }
            closeDialog(options, index);
          } catch (error) {
            console.log(error);
          } finally {
            btnLoading.value = false;
          }
        };
        return action === "view" ? null : (
          <>
            <el-button
              type="danger"
              loading={btnLoading.value}
              onClick={() => handleAudit(row, AgentAuditEnum.Reject)}
            >
              拒绝打回
            </el-button>
            <el-button
              type="primary"
              loading={btnLoading.value}
              onClick={() => handleAudit(row, AgentAuditEnum.Pass)}
            >
              通过上线
            </el-button>
          </>
        );
      }
    });
  };

  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } = useTable();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "id",
      label: "智能体ID",
      minWidth: 100
    },
    {
      prop: "name",
      label: "角色名",
      minWidth: 100
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 120,
      render(value) {
        return (
          (value || value === 0) && (
            <el-tag type={agentStatusMap[value].type}>
              {agentStatusMap[value].label}
            </el-tag>
          )
        );
      }
    },
    {
      prop: "wait_video_status",
      label: "背景视频状态",
      minWidth: 120,
      render(value, { row }) {
        return row.status >= AgentStatusEnum.AuditSuccess ? (
          <el-tag type={agentWaitingVideoStatusMap[value].type}>
            {agentWaitingVideoStatusMap[value].label}
          </el-tag>
        ) : (
          "--"
        );
      }
    },
    {
      prop: "transform_video_status",
      label: "变换视频状态",
      minWidth: 120,
      render(value, { row }) {
        return row.status >= AgentStatusEnum.AuditSuccess ? (
          <el-tag type={agentWaitingVideoStatusMap[value].type}>
            {agentWaitingVideoStatusMap[value].label}
          </el-tag>
        ) : (
          "--"
        );
      }
    },
    {
      prop: "author_id",
      label: "数据来源",
      minWidth: 140,
      render(value) {
        return "用户" + value;
      }
    },
    {
      prop: "extra.agent_img.avatar",
      label: "头像",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
          <ElImage
            style={{ width: "80px" }}
            src={fullUrl}
            fit="contain"
            preview-src-list={[fullUrl]}
            previewTeleported={true}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.agent_img.portrait",
      label: "形象",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
          <ElImage
            style={{ width: "80px" }}
            src={fullUrl}
            fit="contain"
            preview-src-list={[fullUrl]}
            previewTeleported={true}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.agent_img.background",
      label: "背景图",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
          <ElImage
            style={{ width: "80px" }}
            src={fullUrl}
            fit="contain"
            preview-src-list={[fullUrl]}
            previewTeleported={true}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.digital_human_img",
      label: "数字人图片",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
          <ElImage
            style={{ width: "80px" }}
            src={fullUrl}
            fit="contain"
            preview-src-list={[fullUrl]}
            previewTeleported={true}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.voice_tone",
      label: "音频",
      minWidth: 300,
      render(value, data) {
        const rowData = data.row as TableItemType;
        const fullUrl =
          import.meta.env.VITE_OSS_DOMAIN +
          "/character_timbres/" +
          value +
          ".mp3";
        return value ? (
          <audio
            style={{ width: "100%" }}
            src={fullUrl}
            controls
            defaultPlaybackRate={rowData.extra.voice_speed}
            playbackRate={rowData.extra.voice_speed}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.bgm",
      label: "背景音乐",
      minWidth: 300,
      render(value) {
        const bgmEl = value.map(item => {
          const fullUrl =
            import.meta.env.VITE_OSS_DOMAIN + "/bgm/" + item + ".mp3";

          return <audio style={{ width: "100%" }} src={fullUrl} controls />;
        });

        return <div class="flex flex-col gap-2">{bgmEl}</div>;
      }
    },
    {
      prop: "extra.prolog",
      label: "打招呼/开场白",
      minWidth: 300,
      render(value) {
        if (!value) {
          return "--";
        }
        let content = `<div><p>${value.setting}</p>`;
        value?.list?.forEach((item, index) => {
          content += `<p>回复选项${index + 1}:${item}</p>`;
        });
        content += `</div>`;
        return <ReCollapseText maxLines={3} content={content} />;
      }
    },
    {
      prop: "extra.desc",
      label: "简介/背景故事",
      minWidth: 300,
      render(value, data) {
        const rowData = data.row as TableItemType;
        const content = `<div><p>简介:${value || "--"}</p><p>背景故事:${rowData?.extra?.write_mode?.background || "--"}</p></div>`;
        return <ReCollapseText maxLines={3} content={content} />;
      }
    },
    {
      prop: "info",
      label: "角色信息",
      minWidth: 100,
      render(value, data) {
        const rowData = data.row as TableItemType;
        return (
          <el-link
            type="primary"
            onClick={() => {
              handleShowInfo({
                action: "view",
                row: rowData
              });
            }}
          >
            查看
          </el-link>
        );
      }
    },
    {
      prop: "extra.prompt_mode.prompt",
      label: "角色自定义信息/prompt",
      minWidth: 300,
      render(value) {
        const content = value && value.replaceAll("\n", "<br />");
        return <ReCollapseText maxLines={3} content={content} />;
      }
    },
    {
      prop: "other",
      label: "角色其他信息",
      minWidth: 120,
      render(value, data) {
        const rowData = data.row as TableItemType;
        return (
          <el-link
            type="primary"
            onClick={() => {
              handleShowInfo({
                action: "view",
                row: rowData
              });
            }}
          >
            查看
          </el-link>
        );
      }
    },
    {
      prop: "out_extra.agent_video.video_url",
      label: "数字人视频",
      minWidth: 120,
      render(value, data) {
        // const showStatusList = [
        //   AgentStatusEnum.GenerateVideoSuccess,
        //   AgentStatusEnum.videoPublished,
        //   AgentStatusEnum.videoDeprecated
        // ];
        // return value && showStatusList.includes(rowData.status) ? (
        //   <el-link type="primary" onClick={() => showVideoDialog(value)}>
        //     查看视频
        //   </el-link>
        // ) : (
        //   "--"
        // );
        const rowData = data.row as TableItemType;
        return value && rowData.status != AgentStatusEnum.GeneratingVideo ? (
          <el-link type="primary" onClick={() => showVideoDialog(value)}>
            查看视频
          </el-link>
        ) : (
          "--"
        );
      }
    },
    {
      prop: "out_extra.agent_transform_video",
      label: "变换视频",
      minWidth: 260,
      render(value: TableItemType["out_extra"]["agent_transform_video"]) {
        return (
          <>
            <div>
              {value?.bg_to_digitalpeople_video?.video_url ? (
                <el-link
                  type="primary"
                  onClick={() =>
                    showVideoDialog(value.bg_to_digitalpeople_video.video_url)
                  }
                >
                  查看背景到数字人变换视频
                </el-link>
              ) : (
                "--"
              )}
            </div>
            <div>
              {value?.digitalpeople_to_bg_video?.video_url ? (
                <el-link
                  type="primary"
                  onClick={() =>
                    showVideoDialog(value.digitalpeople_to_bg_video.video_url)
                  }
                >
                  查看数字人到背景变换视频
                </el-link>
              ) : (
                "--"
              )}
            </div>
          </>
        );
      }
    },
    {
      prop: "out_extra.agent_waiting_video.video_url",
      label: "背景视频",
      minWidth: 120,
      render(value) {
        return value ? (
          <el-link type="primary" onClick={() => showVideoDialog(value)}>
            查看视频
          </el-link>
        ) : (
          "--"
        );
      }
    },
    {
      prop: "audit_time",
      label: "审核时间",
      minWidth: 120,
      render(value) {
        return value ? utcToCst(value) : "--";
      }
    },
    {
      prop: "publish_time",
      label: "上传时间",
      minWidth: 120,
      render(value) {
        return value ? utcToCst(value) : "--";
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "智能体列表",
    columnSetting: { dragSort: true },
    refresh: true
  };

  return {
    tableConfig,
    titleBar,
    tableData,
    pageInfo,
    total,
    loadingStatus,
    switching,
    handleShowInfo
  };
};

export default useAdminTable;
