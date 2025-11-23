import { Status, Statuses } from "@/enums/common";
import { ElTag } from "element-plus";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import type { TableListType } from "./type";

const useAdminTable = () => {
  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } =
    useTable<TableListType>();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "id",
      label: "用户id",
      width: 190,
      valueType: "copy",
      editable: false
    },
    {
      prop: "name",
      label: "名称",
      tableColumnProps: {
        showOverflowTooltip: true
      },
      formProps: {
        rules: {
          name: [
            {
              required: true,
              message: "名称不能为空",
              trigger: "blur"
            }
          ]
        }
      }
    },
    {
      prop: "address",
      label: "地址",
      tableColumnProps: {
        showOverflowTooltip: true
      },
      formProps: {
        rules: {
          address: [
            {
              required: true,
              message: "地址不能为空",
              trigger: "blur"
            }
          ]
        }
      }
    },

    {
      prop: "status",
      label: "状态",
      hideInSearch: true,
      valueType: "switch",
      options: Statuses,
      fieldProps: {
        activeValue: Status.On,
        inactiveValue: Status.Off,
        inlinePrompt: true,
        width: 60,
        activeText: "开启",
        inactiveText: "禁用",
        style: {
          "--el-switch-off-color": "#ff4949"
        }
      },
      render: value => {
        const target = Statuses.find(item => item.value === value);
        return <ElTag type={target.type}>{target.label}</ElTag>;
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "（请修改列表名字）",
    columnSetting: { dragSort: true },
    refresh: true
  };

  return { tableConfig, titleBar, tableData, pageInfo, total, loadingStatus };
};

export default useAdminTable;
