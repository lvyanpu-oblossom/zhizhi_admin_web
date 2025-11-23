import { type ActionBarProps, useTable } from "plus-pro-components";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "发布为数字人",
      code: "publish",
      confirm: {
        message: "确认发布为数字人吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        return !!!row.characterIsPublish;
      }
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
