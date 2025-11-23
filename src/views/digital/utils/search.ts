import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import { digitalStatusOptions } from "@/enums/digital";
import { generateSourceOptions } from "@/enums/story";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    statusList: null,
    source: null,
    name: null
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    {
      prop: "source",
      label: "数据来源",
      valueType: "select",
      options: generateSourceOptions,
      formItemProps: {
        labelWidth: 80
      }
    },

    {
      prop: "statusList",
      label: "审核状态",
      valueType: "select",
      options: digitalStatusOptions,
      fieldProps: {
        placeholder: "请选择审核状态",
        multiple: true,
        collapseTags: true,
        collapseTagsTooltip: true
      },
      formItemProps: {
        labelWidth: 80
      }
    },
    {
      prop: "name",
      label: "角色名称",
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
