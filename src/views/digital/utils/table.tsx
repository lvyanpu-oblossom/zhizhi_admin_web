import { DigitalStatus, digitalStatusOptions } from "@/enums/digital";
import { ElImage } from "element-plus";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";

const useAdminTable = () => {
  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } = useTable();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "id",
      label: "角色ID",
      minWidth: 100
    },
    {
      prop: "character_name",
      label: "角色名",
      minWidth: 120
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 120,
      valueType: "select",
      options: digitalStatusOptions,
      render(value) {
        const target = digitalStatusOptions.find(item => item.value === value);
        return <el-tag type={target.type}>{target?.label}</el-tag>;
      }
    },
    {
      prop: "agent_id",
      label: "智能体ID",
      minWidth: 120,
      render(value) {
        return <span>{value || "--"}</span>;
      }
    },
    {
      prop: "source",
      label: "数据来源",
      minWidth: 200
    },
    {
      prop: "image",
      label: "角色形象",
      minWidth: 140,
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
      prop: "reviewer",
      label: "审核人",
      minWidth: 120,
      render() {
        return "--";
      }
    },
    {
      prop: "review_time",
      label: "审核时间",
      minWidth: 220,
      render(value, { row }) {
        return value &&
          [DigitalStatus.AuditPassed, DigitalStatus.Invalid].includes(
            row.status
          )
          ? value
          : "--";
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "数字人列表",
    columnSetting: { dragSort: true },
    refresh: true
  };

  return {
    tableConfig,
    titleBar,
    tableData,
    pageInfo,
    total,
    loadingStatus
  };
};

export default useAdminTable;
