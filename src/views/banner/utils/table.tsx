import {
  type ActivityShelfStatusEnum,
  ActivityShelfStatusMap
} from "@/enums/activity";
import { ElImage } from "element-plus";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import type { TableItemType } from "./type";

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
      prop: "name",
      label: "名称",
      minWidth: 200
    },
    {
      prop: "cover_url",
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
      prop: "status",
      label: "状态",
      render(value: ActivityShelfStatusEnum) {
        return (
          <el-tag type={ActivityShelfStatusMap[value]?.type || "primary"}>
            {ActivityShelfStatusMap[value]?.label || "未知"}
          </el-tag>
        );
      },
      minWidth: 100
    },
    // {
    //   prop: "link_url",
    //   label: "链接",
    //   valueType: "link",
    //   tableColumnProps: {
    //     showOverflowTooltip: true
    //   },
    //   minWidth: "200"
    // },
    {
      prop: "time",
      label: "时间",
      minWidth: 200,
      render(value, data) {
        const row = data.row as TableItemType;
        return `${row?.from_time} 至 ${row?.to_time}`;
      }
    },
    {
      prop: "sort",
      label: "排序",
      minWidth: 100
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "banner列表",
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
