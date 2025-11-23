import { ElImage } from "element-plus";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";

const useAdminTable = () => {
  /** 是否切换中 */
  const switching = ref(false);

  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } = useTable();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "id",
      label: "ID",
      minWidth: 40
    },

    // {
    //   prop: "work_id",
    //   label: "智能体ID",
    //   minWidth: 100
    // },

    {
      prop: "name",
      label: "海龟汤名称",
      minWidth: 150
    },

    {
      prop: "cover",
      label: "海龟汤封面",
      minWidth: 100,
      valueType: "img",
      render(value) {
        const url = value || "";
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + url;
        return url ? (
          <ElImage
            style={{ width: "100px", height: "100px" }}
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
      prop: "video_path",
      label: "海龟汤视频",
      minWidth: 150,
      valueType: "img",
      render(value) {
        const url = value || "";
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + url;
        return url ? (
          <video
            src={fullUrl}
            style={{ width: "200px", height: "100px" }}
            controls
            preload="metadata"
          />
        ) : (
          "--"
        );
      }
    },

    {
      prop: "answer",
      label: "汤底",
      minWidth: 100,
      valueType: "text"
    },

    {
      prop: "question",
      label: "汤面",
      minWidth: 100,
      valueType: "text"
    },

    {
      prop: "description",
      label: "描述",
      minWidth: 100
    },

    {
      prop: "round",
      label: "轮次",
      minWidth: 100
    },

    // {
    //   prop: "status",
    //   label: "状态",
    //   minWidth: 100
    // },

    {
      prop: "agent_name",
      label: "角色名称",
      minWidth: 100
    },

    {
      prop: "persona_name",
      label: "面具名称",
      minWidth: 100
    },

    {
      prop: "bgm_name",
      label: "背景音乐名称",
      minWidth: 100
    },

    {
      prop: "created_at",
      label: "创建时间",
      minWidth: 100
    }

    // {
    //   prop: "updated_at",
    //   label: "更新时间",
    //   minWidth: 100
    // }

    // {
    //   prop: "deleted_at",
    //   label: "删除时间",
    //   minWidth: 100
    // },

    // {
    //   prop: "is_deleted",
    //   label: "是否已删除",
    //   minWidth: 100
    // },
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "海龟汤列表",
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
    switching
  };
};

export default useAdminTable;
