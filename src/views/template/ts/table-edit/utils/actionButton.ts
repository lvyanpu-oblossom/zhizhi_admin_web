import type {
  ActionBarProps,
  ButtonsCallBackParams
} from "plus-pro-components";
import useEditActionButton, {
  type UseEditActionButtonParams,
  type CbFn
} from "@/views/hooks/editActionButton";
import type { TableListType } from "./type";
import type { Ref } from "vue";
/**
 * 更新状态下可以编辑的字段
 */
const CAN_EDIT_BY_UPDATE_STATE = ["name"];

type UseActionButtonParams = {
  tableData: Ref<TableListType>;
  onSave: CbFn;
  onCancel: CbFn;
  onEdit: CbFn;
  onDel: (rows: TableListType) => void;
};

const useActionButton = ({
  tableData,
  onSave,
  onCancel,
  onEdit,
  onDel
}: UseActionButtonParams) => {
  const actionButtonConfig: UseEditActionButtonParams<TableListType> = {
    tableData: tableData,
    canEditField: CAN_EDIT_BY_UPDATE_STATE,
    handle: {
      cbSave: onSave,
      cbCancel: onCancel,
      cbEdit: onEdit
    },
    extButtons: [
      {
        text: "删除",
        code: "delete",
        confirm: {
          message: "确认删除吗？删除后将不可恢复！",
          options: {
            type: "warning"
          }
        },
        props: { type: "warning" },
        onConfirm: (params: ButtonsCallBackParams) => {
          onDel([params.row as TableListType[number]]);
        }
      }
    ]
  };

  const { buttons, hasEditStatusRow, handleAdd } =
    useEditActionButton(actionButtonConfig);

  /**
   * 操作栏配置
   */
  const actionBarConfig: ActionBarProps = {
    buttons: buttons.value,
    actionBarTableColumnProps: {
      align: "center"
    },
    width: 140
  };

  return {
    buttons,
    actionBarConfig,
    hasEditStatusRow,
    handleAdd
  };
};

export default useActionButton;
