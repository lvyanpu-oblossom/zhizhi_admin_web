import { type ActionBarProps, useTable } from "plus-pro-components";
import { ShelveStatus, RecommendStatus } from "@/enums/common";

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
    },

    {
      text: "下架",
      code: "shelve_statusOff",
      confirm: {
        message: "确认下架吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" },
      show(row) {
        return row.shelve_status === ShelveStatus.Up;
      }
    },
    {
      text: "上架",
      code: "shelve_statusOn",
      confirm: {
        message: "确认上架吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        return row.shelve_status === ShelveStatus.Down;
      }
    },

    {
      text: "取消推荐",
      code: "recommend_statusOff",
      confirm: {
        message: "确认取消推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" },
      show(row) {
        return row.recommend_status === RecommendStatus.Yes;
      }
    },
    {
      text: "推荐",
      code: "recommend_statusOn",
      confirm: {
        message: "确认推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        return row.recommend_status === RecommendStatus.No;
      }
    },

    {
      text: "同步",
      code: "synchronize_statusOn",
      confirm: {
        message: "确认同步吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        return row.shelve_status === ShelveStatus.Up;
      }
      // show(row) {
      //   return row.synchronize_status === ShelveStatus.Up;
      // }
      // show: ({ row: _row }) => true
    },

    {
      text: "局部更新",
      code: "partialupdate",
      confirm: {
        message: "确认要局部更新吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" },
      show: ({ row: _row }) => false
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
    width: 300,
    showNumber: 5,
    showLimitIncludeMore: true
  };

  return {
    buttons,
    actionBarConfig
  };
};

export default useActionButton;
