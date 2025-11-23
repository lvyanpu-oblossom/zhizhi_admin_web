import {
  type DigitalInviteStatus,
  digitalInviteStatusTypeMap
} from "@/enums/digital";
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
      prop: "user_id",
      label: "用户id",
      minWidth: 200
    },
    {
      prop: "email",
      label: "申请邮箱",
      minWidth: 200
    },
    {
      prop: "purpose",
      label: "申请事由",
      minWidth: 300
    },
    {
      prop: "create_time",
      label: "申请时间",
      minWidth: 200
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 120,
      render(value) {
        const target = value as DigitalInviteStatus;
        return (
          <el-tag type={digitalInviteStatusTypeMap[target].type}>
            {digitalInviteStatusTypeMap[target].label}
          </el-tag>
        );
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "数字邀请码列表",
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
