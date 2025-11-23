import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import type { SearchFormType } from "./type";
import { cloneDeep } from "@pureadmin/utils";

const useSearch = () => {
  /**
   * 表单相关props
   */
  const searchForm = ref<SearchFormType>({
    id: null,
    work_id: null,
    cover: null,
    video_path: null,
    name: null,
    answer: null,
    question: null,
    description: null,
    round: null,
    status: null,
    agent_id: null,
    agent_name: null,
    persona_id: null,
    persona_name: null,
    bgm_id: null,
    bgm_name: null
  });

  const defaultSearchForm: SearchFormType = cloneDeep(searchForm.value);

  /**
   * 搜索相关列展示
   */
  const searchColumns: PlusColumn[] = [
    // {
    //   prop: "id",
    //   label: "ID",
    //   valueType: "input-number",
    //   fieldProps: {
    //     min: 0,
    //     max: 999999,
    //     precision: 0,
    //     step: 1,
    //   },
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   }
    // },

    // {
    //   prop: "work_id",
    //   label: "智能体ID",
    //   valueType: "input-number",
    //   fieldProps: {
    //     min: 0,
    //     max: 999999,
    //     precision: 0,
    //     step: 1,
    //   },
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   }
    // },

    {
      prop: "name",
      label: "名称",
      valueType: "input",
      formItemProps: {
        rules: {
          required: false,
          message: "不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        showWordLimit: true,
        maxlength: 50
      }
    },

    {
      prop: "answer",
      label: "汤底",
      valueType: "input",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 500
      },
      formItemProps: {
        rules: {
          required: false,
          message: "不能为空",
          trigger: "blur"
        }
      }
    },

    {
      prop: "question",
      label: "汤面",
      valueType: "input",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 500
      },
      formItemProps: {
        rules: {
          required: false,
          message: "不能为空",
          trigger: "blur"
        }
      }
    }

    // {
    //   prop: "description",
    //   label: "描述",
    //   valueType: "input",
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   },
    //   fieldProps: {
    //     showWordLimit: true,
    //     maxlength: 50
    //   }
    // },

    // {
    //   prop: "round",
    //   label: "轮次",
    //   valueType: "input-number",
    //   fieldProps: {
    //     min: 0,
    //     max: 999999,
    //     precision: 0,
    //     step: 1,
    //   },
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   }
    // },

    // {
    //   prop: "status",
    //   label: "状态",
    //   valueType: "input",
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   },
    //   fieldProps: {
    //     showWordLimit: true,
    //     maxlength: 50
    //   }
    // },

    // {
    //   prop: "agent_name",
    //   label: "角色名称",
    //   valueType: "input",
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   },
    //   fieldProps: {
    //     showWordLimit: true,
    //     maxlength: 50
    //   }
    // },

    // {
    //   prop: "persona_name",
    //   label: "面具名称",
    //   valueType: "input",
    //   formItemProps: {
    //     rules: {
    //       required: false,
    //       message: "不能为空",
    //       trigger: "blur"
    //     }
    //   },
    //   fieldProps: {
    //     showWordLimit: true,
    //     maxlength: 50
    //   }
    // },
  ];

  return {
    searchForm,
    searchColumns,
    defaultSearchForm
  };
};

export default useSearch;
