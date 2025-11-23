import { Statuses } from "@/enums/common";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref({
    name: "",
    status: null
  });

  const defaultSearchForm = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns = [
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
