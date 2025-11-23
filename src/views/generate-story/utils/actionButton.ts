import { StoryStatus } from "@/enums/story";
import { type ActionBarProps, useTable } from "plus-pro-components";
import type { TableItemType } from "./type";
import { RecommendStatus, ShelveStatus } from "@/enums/common";

const useActionButton = () => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "重新生成",
      code: "regenerate-by-success",
      props: { type: "primary" },
      show(row) {
        const rowData = row as TableItemType;
        return [
          StoryStatus.GenerateSuccess,
          StoryStatus.UnderAudit,
          StoryStatus.AuditSuccess
        ].includes(rowData.status);
      }
    },
    {
      text: "重新生成",
      code: "regenerate-by-failed",
      props: { type: "primary" },
      show(row) {
        const rowData = row as TableItemType;
        return [StoryStatus.GenerateFailed].includes(rowData.status);
      }
    },
    {
      text: "通过",
      code: "approve",
      confirm: {
        message: "确认通过吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "success" },
      show(row) {
        const rowData = row as TableItemType;
        return [StoryStatus.GenerateSuccess, StoryStatus.UnderAudit].includes(
          rowData.status
        );
      }
    },
    {
      text: "废弃",
      code: "deprecate",
      confirm: {
        message: "确认废弃吗？",
        options: {
          type: "error"
        }
      },
      props: { type: "danger" },
      show(row) {
        const rowData = row as TableItemType;
        return [StoryStatus.GenerateSuccess, StoryStatus.UnderAudit].includes(
          rowData.status
        );
      }
    },
    {
      text: "发布为数字人",
      code: "publish",
      props: { type: "warning" },
      show(row) {
        const rowData = row as TableItemType;
        return [StoryStatus.AuditSuccess].includes(rowData.status);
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
    //   props: { type: "primary" },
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
    },
    {
      text: "推荐",
      code: "recommend",
      confirm: {
        message: "确认将此作品设置为推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "primary" },
      show(row) {
        const rowData = row as TableItemType;
        return (
          Number(rowData.work_id) > 0 &&
          rowData.recommend_status === RecommendStatus.No
        );
      }
    },
    {
      text: "取消推荐",
      code: "cancelRecommend",
      confirm: {
        message: "确认将此作品取消推荐吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show(row) {
        const rowData = row as TableItemType;
        return (
          Number(rowData.work_id) > 0 &&
          rowData.recommend_status === RecommendStatus.Yes
        );
      }
    }
  ];

  /**
   * 操作栏配置
   */
  const actionBarConfig: ActionBarProps = {
    buttons: buttons.value,
    showNumber: 2,
    actionBarTableColumnProps: {
      align: "center"
    },
    width: 280
  };

  return {
    buttons,
    actionBarConfig
  };
};

export default useActionButton;
