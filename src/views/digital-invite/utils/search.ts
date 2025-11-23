import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import {
  DigitalInviteStatus,
  digitalInviteStatusOptions
} from "@/enums/digital";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    email: "",
    status: DigitalInviteStatus.All,
    timeRange: []
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    {
      prop: "status",
      label: "审核状态",
      valueType: "select",
      options: digitalInviteStatusOptions,
      formItemProps: {
        labelWidth: 80
      },
      fieldProps: {
        clearable: false
      },
      colProps: {
        span: 4
      }
    },
    {
      prop: "email",
      label: "邮箱",
      valueType: "input",
      formItemProps: {
        labelWidth: 60
      },
      fieldProps: {
        clearable: true
      }
    },
    {
      prop: "timeRange",
      label: "时间",
      valueType: "date-picker",
      formItemProps: {
        labelWidth: 50
      },
      fieldProps: {
        type: "daterange",
        rangeSeparator: "至",
        startPlaceholder: "开始时间",
        endPlaceholder: "结束时间",
        // valueFormat: "YYYY-MM-DD HH:mm:ss",
        // 时间格式为时间戳
        valueFormat: "x",
        defaultTime: [
          new Date(2000, 1, 1, 0, 0, 0),
          new Date(2000, 2, 1, 23, 59, 59)
        ]
      },
      colProps: {
        span: 8
      }
    }
  ];

  return {
    searchForm,
    searchColumns,
    defaultSearchForm
  };
};

export default useSearch;
