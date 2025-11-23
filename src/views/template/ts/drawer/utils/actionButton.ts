import { type ActionBarProps, useTable } from "plus-pro-components";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "编辑",
      code: "edit",
      props: { type: "primary" }
    },
    {
      text: "删除",
      code: "delete",
      confirm: {
        message: "确认删除吗？删除后将不可恢复！",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" }
    }
  ];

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
    actionBarConfig
  };
};

export default useActionButton;
