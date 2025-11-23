import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import { generateSourceOptions } from "@/enums/story";
import { agentStatusOptions } from "@/enums/agent";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    source: null,
    status: null,
    agent_id: null,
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
      prop: "status",
      label: "审核状态",
      valueType: "select",
      options: agentStatusOptions,
      formItemProps: {
        labelWidth: 80
      }
    },

    {
      prop: "agent_id",
      label: "角色ID",
      valueType: "input",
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
