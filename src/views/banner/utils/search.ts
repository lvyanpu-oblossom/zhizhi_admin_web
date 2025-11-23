import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import { ActivityShelfStatusOptions } from "@/enums/activity";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    id_or_name: "",
    type: "all",
    from_time: "",
    to_time: "",
    timeRange: []
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    {
      prop: "type",
      label: "状态",
      valueType: "select",
      options: ActivityShelfStatusOptions,
      formItemProps: {
        labelWidth: 50
      },
      fieldProps: {
        clearable: false
      },
      colProps: {
        span: 4
      }
    },
    {
      prop: "timeRange",
      label: "时间",
      valueType: "date-picker",
      fieldProps: {
        type: "daterange",
        rangeSeparator: "至",
        startPlaceholder: "开始时间",
        endPlaceholder: "结束时间",
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        defaultTime: [
          new Date(2000, 1, 1, 0, 0, 0),
          new Date(2000, 2, 1, 23, 59, 59)
        ]
      },
      formItemProps: {
        labelWidth: 50
      },
      colProps: {
        span: 8
      }
    },
    {
      prop: "id_or_name",
      label: "名称/ID",
      valueType: "input",
      formItemProps: {
        labelWidth: 80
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
