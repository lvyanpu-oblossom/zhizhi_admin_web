import { StoryStatus } from "@/enums/story";
import { type ActionBarProps, useTable } from "plus-pro-components";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "重新机审",
      code: "reAutoReview",
      props: { type: "primary" },
      show(row) {
        return row.status === StoryStatus.AutoReviewFailed;
      }
    },
    {
      text: "审核",
      code: "review",
      props: { type: "primary" },
      show(row) {
        return row.status === StoryStatus.UnderBasicReview;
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
    width: 120
  };

  return {
    buttons,
    actionBarConfig
  };
};

export default useActionButton;
