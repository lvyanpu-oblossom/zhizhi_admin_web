import { Status, Statuses } from "@/enums/common";
import { ElMessageBox } from "element-plus";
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
      label: "用户id",
      width: 190,
      valueType: "copy"
    },
    {
      prop: "name",
      label: "名称",
      tableColumnProps: {
        showOverflowTooltip: true
      }
    },
    {
      prop: "address",
      label: "地址",
      tableColumnProps: {
        showOverflowTooltip: true
      }
    },
    {
      prop: "status",
      label: "状态",
      valueType: "switch",
      options: Statuses,
      editable: true,
      fieldProps: {
        activeValue: Status.On,
        inactiveValue: Status.Off,
        inlinePrompt: true,
        width: 60,
        activeText: "开启",
        inactiveText: "禁用",
        style: {
          "--el-switch-off-color": "#ff4949"
        },
        beforeChange: () => {
          return new Promise((resolve, reject) => {
            ElMessageBox.confirm("确认修改状态吗？", "提示", {
              type: "warning"
            })
              .then(async () => {
                switching.value = true;
                resolve(true);
              })
              .catch(() => {
                switching.value = false;
                reject(false);
              });
          });
        }
      },
      width: 100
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
