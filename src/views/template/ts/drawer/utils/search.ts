import { Statuses } from "@/enums/common";
import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    name: "",
    status: null
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    {
      prop: "name",
      label: "名称",
      valueType: "input",
      formItemProps: {
        labelWidth: 60
      }
    },

    {
      prop: "status",
      label: "状态",
      valueType: "select",
      options: Statuses,
      formItemProps: {
        labelWidth: 60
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
