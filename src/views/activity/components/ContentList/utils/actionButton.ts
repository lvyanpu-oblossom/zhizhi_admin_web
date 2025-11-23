import { type ActionBarProps, useTable } from "plus-pro-components";
import type { PropsContentStatus } from "./type";
import type { Ref } from "vue";

const useActionButton = ({
  contentType,
  total,
  pageInfo,
  tableData
}: {
  contentType: PropsContentStatus;
  total: Ref<number>;
  pageInfo: Ref<{
    page: number;
    pageSize: number;
  }>;
  tableData: Ref<any[]>;
}) => {
  const { buttons } = useTable();

  buttons.value = [
    {
      text: "置顶",
      code: "top",
      confirm: {
        message: "确认置顶该内容吗？",
        options: {
          type: "warning"
        }
      },
      // props: { type: "primary" },
      // props() {
      //   return {
      //     type: "primary",
      //     disabled: () => {
      //       console.log(index, "===");

      //       return pageInfo.value.pageSize === 1 && index === 0;
      //     }
      //   };
      // },
      props(row, index) {
        return {
          type: "primary",
          disabled: pageInfo.value.page === 1 && index === 0
        };
      },
      show() {
        return contentType === "bound";
      }
    },
    {
      text: "置底",
      code: "bottom",
      confirm: {
        message: "确认置底该内容吗？",
        options: {
          type: "warning"
        }
      },
      props(row, index) {
        return {
          type: "warning",
          disabled:
            Math.ceil(total.value / pageInfo.value.pageSize) ===
              pageInfo.value.page && index === tableData.value.length - 1
        };
      },
      show() {
        return contentType === "bound";
      }
    },
    {
      text: "移除",
      code: "remove",
      confirm: {
        message: "确认移除该内容吗？",
        options: {
          type: "warning"
        }
      },
      props: { type: "danger" },
      show() {
        return contentType === "bound";
      }
    },
    {
      text: "添加",
      code: "add",
      props: { type: "primary" },
      show() {
        return contentType === "unbound";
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
