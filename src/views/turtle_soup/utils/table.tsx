import { type ShelveStatus, ShelfStatusMap } from "@/enums/common";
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
      minWidth: 100
    },
    {
      prop: "work_id",
      label: "WorkId",
      minWidth: 100,
      hideInTable: true
    },
    {
      prop: "name",
      label: "名称",
      minWidth: 200
    },
    {
      prop: "cover",
      label: "封面",
      minWidth: 120,
      valueType: "img",
      render(value) {
        const url = value || "";
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + url;
        return url ? (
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
      prop: "answer",
      label: "汤面",
      minWidth: 200,
      tableColumnProps: {
        showOverflowTooltip: true
      }
    },
    {
      prop: "answer",
      label: "汤底",
      minWidth: 200,
      tableColumnProps: {
        showOverflowTooltip: true
      }
    },
    {
      prop: "round",
      label: "轮次",
      minWidth: 100
    },
    {
      prop: "status",
      label: "状态",
      render(value: ShelveStatus) {
        return (
          <el-tag type={ShelfStatusMap[value]?.type || "primary"}>
            {ShelfStatusMap[value]?.label || "未知"}
          </el-tag>
        );
      },
      minWidth: 100
    }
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
