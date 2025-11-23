import { ShelveStatus } from "@/enums/common";
import { DigitalStatus } from "@/enums/digital";
import { type ActionBarProps, useTable } from "plus-pro-components";
import type { TableItemType } from "./type";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "审核",
      code: "audit",
      props: { type: "primary" },
      show(row) {
        return row.status === DigitalStatus.UnAudited;
      }
    },
    {
      text: "重新生成",
      code: "regenerate",
      confirm: {
        message: "确认重新生成吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "warning" },
      show(row) {
        return row.status === DigitalStatus.GenerateFailed;
      }
    },
    {
      text: "作废",
      code: "invalid",
      confirm: {
        message: "确认作废吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row) {
        return row.status === DigitalStatus.GenerateFailed;
      }
    },
    // {
    //   text: "上架",
    //   code: "shelveUp",
    //   confirm: {
    //     message: "确认上架吗？",
    //     options: {
    //       type: "warning"
    //     }
    //   },
    //   props: { type: "danger" },
    //   show(row) {
    //     const rowData = row as TableItemType;
    //     return (
    //       Number(rowData.work_id) > 0 &&
    //       rowData.shelve_status === ShelveStatus.Down
    //     );
    //   }
    // },
    {
      text: "下架",
      code: "shelveDown",
      confirm: {
        message: "确认下架吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row) {
        const rowData = row as TableItemType;
        return (
          Number(rowData.work_id) > 0 &&
          rowData.shelve_status === ShelveStatus.Up
        );
      }
    }
    // {
    //   text: "推荐",
    //   code: "recommend",
    //   confirm: {
    //     message: "确认将此数字人设置为推荐吗？",
    //     options: {
    //       type: "warning"
    //     }
    //   },
    //   props: { type: "primary" },
    //   show(row) {
    //     const rowData = row as TableItemType;
    //     return (
    //       Number(rowData.work_id) > 0 &&
    //       rowData.recommend_status === RecommendStatus.No
    //     );
    //   }
    // },
    // {
    //   text: "取消推荐",
    //   code: "cancelRecommend",
    //   confirm: {
    //     message: "确认将此数字人取消推荐吗？",
    //     options: {
    //       type: "warning"
    //     }
    //   },
    //   props: { type: "danger" },
    //   show(row) {
    //     const rowData = row as TableItemType;
    //     return (
    //       Number(rowData.work_id) > 0 &&
    //       rowData.recommend_status === RecommendStatus.Yes
    //     );
    //   }
    // }
  ];

  /**
   * 操作栏配置
   */
  const actionBarConfig: ActionBarProps = {
    buttons: buttons.value,
    showNumber: 3,
    actionBarTableColumnProps: {
      align: "center"
    },
    width: 180
  };

  return {
    buttons,
    actionBarConfig
  };
};

export default useActionButton;
