import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";
import {
  // publishChangeTypeOptions,
  STORY_CATEGORY_CASCADE,
  storyStatusOptions,
  storyTagOptions
} from "@/enums/story";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    statusList: null,
    book_type: null,
    tagsList: null,
    id: "",
    publish_change_type: "",
    name: "",
    had_published: undefined
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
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
      options: storyStatusOptions,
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
      prop: "tagsList",
      label: "内容标签",
      valueType: "cascader",
      options: STORY_CATEGORY_CASCADE,
      formItemProps: {
        labelWidth: 80
      },
      fieldProps: {
        multiple: true,
        collapseTags: true,
        collapseTagsTooltip: true
      }
    },
    {
      prop: "id",
      label: "内容/用户ID",
      valueType: "input",
      formItemProps: {
        labelWidth: 100
      }
    },
    // {
    //   prop: "publish_change_type",
    //   label: "上传类别",
    //   valueType: "select",
    //   options: publishChangeTypeOptions,
    //   formItemProps: {
    //     labelWidth: 80
    //   }
    // },
    {
      prop: "had_published",
      label: "上传类别",
      valueType: "select",
      options: [
        {
          label: "首次上传",
          value: 1
        },
        {
          label: "再次上传",
          value: 2
        }
      ],
      formItemProps: {
        labelWidth: 80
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
