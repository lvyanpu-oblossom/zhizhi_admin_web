import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import ReCollapseText from "@/components/ReCollapseText/index.vue";
import { activityContentTypeMap } from "@/enums/activity";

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
      prop: "name",
      label: "名称",
      minWidth: 150
    },
    {
      prop: "type",
      label: "类别",
      minWidth: 100,
      valueType: "tag",
      render(value) {
        return <el-tag>{activityContentTypeMap[value]?.label}</el-tag>;
      }
    },
    {
      prop: "description",
      label: "介绍",
      minWidth: 300,
      render(value) {
        return <ReCollapseText content={value} maxLines={2} lineHeight={24} />;
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "",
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
