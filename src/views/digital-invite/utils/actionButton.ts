import { DigitalInviteStatus } from "@/enums/digital";
import { type ActionBarProps, useTable } from "plus-pro-components";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "通过",
      code: "approve",
      props: { type: "success" },
      confirm: {
        message: "确认通过吗？",
        options: {
          type: "success"
        }
      },
      show(row) {
        return row.status === DigitalInviteStatus.Pending;
      }
    },
    {
      text: "拒绝",
      code: "decline",
      props: { type: "danger" },
      confirm: {
        message: "确认拒绝吗？",
        options: {
          type: "error"
        }
      },
      show(row) {
        return row.status === DigitalInviteStatus.Pending;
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
