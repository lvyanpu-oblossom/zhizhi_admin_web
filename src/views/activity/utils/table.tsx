import {
  ActivityShelfStatusMap,
  type ActivityShelfStatusEnum
} from "@/enums/activity";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import ReCollapseText from "@/components/ReCollapseText/index.vue";
import type { TableItemType } from "./type";
import type { PropsContentStatus } from "../components/ContentList/utils/type";

const useAdminTable = ({
  showActivityContentList
}: {
  showActivityContentList: (
    row: TableItemType,
    contentType: PropsContentStatus
  ) => void;
}) => {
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
      label: "活动ID",
      minWidth: 80
    },
    {
      prop: "name",
      label: "活动名称",
      minWidth: 150
    },
    {
      prop: "description",
      label: "活动简介",
      minWidth: 300,
      render(value) {
        return <ReCollapseText content={value} maxLines={2} lineHeight={24} />;
      }
    },
    {
      prop: "content",
      label: "活动内容",
      minWidth: 100,
      render(value, { row }) {
        return (
          <el-link
            type="primary"
            onClick={() =>
              showActivityContentList(row as TableItemType, "bound")
            }
          >
            查看列表
          </el-link>
        );
      }
    },
    {
      prop: "status",
      label: "活动状态",
      render(value: ActivityShelfStatusEnum) {
        return (
          <el-tag type={ActivityShelfStatusMap[value]?.type || "primary"}>
            {ActivityShelfStatusMap[value]?.label || "未知"}
          </el-tag>
        );
      },
      minWidth: 100
    },
    {
      prop: "time",
      label: "活动时间",
      minWidth: 200,
      render(value, data) {
        const row = data.row as TableItemType;
        return `${row?.from_time} 至 ${row?.to_time}`;
      }
    },
    {
      prop: "sort",
      label: "活动排序",
      minWidth: 100
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "活动列表",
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
