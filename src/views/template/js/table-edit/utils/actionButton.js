import useEditActionButton from "@/views/hooks/editActionButton";

/**
 * 更新状态下可以编辑的字段
 */
const CAN_EDIT_BY_UPDATE_STATE = ["name"];

const useActionButton = ({ tableData, onSave, onCancel, onEdit, onDel }) => {
  const actionButtonConfig = {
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
        onConfirm: params => {
          onDel([params.row]);
        }
      }
    ]
  };

  const { buttons, hasEditStatusRow, handleAdd } =
    useEditActionButton(actionButtonConfig);

  /**
   * 操作栏配置
   */
  const actionBarConfig = {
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
