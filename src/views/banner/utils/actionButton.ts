import { ActivityShelfStatusEnum } from "@/enums/activity";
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
      text: "下架",
      code: "off",
      confirm: {
        message: "确认下架该banner吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" },
      show(row) {
        return row.status === ActivityShelfStatusEnum.ON;
      }
    },
    {
      text: "上架",
      code: "on",
      confirm: {
        message: "确认上架该banner吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        return row.status === ActivityShelfStatusEnum.OFF;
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
