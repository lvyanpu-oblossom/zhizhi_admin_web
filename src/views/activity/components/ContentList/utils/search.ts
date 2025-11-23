import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import { activityContentTypeOptions } from "@/enums/activity";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    // type: ""
    work_type: ""
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    {
      prop: "work_type",
      label: "类别",
      valueType: "select",
      options: activityContentTypeOptions,
      formItemProps: {
        labelWidth: 50
      },
      fieldProps: {
        clearable: false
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
