import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import {
  generateSourceOptions,
  generateStoryStatusOptions,
  storyTagOptions
} from "@/enums/story";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    id: "",
    statusList: null,
    book_type: null,
    source: null,
    name: ""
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
      fieldProps: {
        placeholder: "请选择审核状态",
        multiple: true,
        collapseTags: true,
        collapseTagsTooltip: true
      },
      options: generateStoryStatusOptions,
      formItemProps: {
        labelWidth: 80
      }
    },
    {
      prop: "book_type",
      label: "内容类型",
      valueType: "select",
      options: storyTagOptions,
      formItemProps: {
        labelWidth: 80
      }
    },
    {
      prop: "id",
      label: "内容ID",
      valueType: "input",
      formItemProps: {
        labelWidth: 60
      }
    },
    {
      prop: "name",
      label: "作品名称",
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
