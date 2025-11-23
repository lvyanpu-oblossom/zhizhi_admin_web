import type { PlusColumn, PlusFormProps } from "plus-pro-components";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { ReviewFormType } from "./type";
import { STORY_CATEGORY_CASCADE, storyTagOptions } from "@/enums/story";
import dayjs from "dayjs";
import { useRouter } from "vue-router";

const useReviewForm = () => {
  const router = useRouter();
  /**
   * 表单相关props
   */
  const reviewForm = ref<ReviewFormType>({
    id: null,
    tags: [],
    status: null,
    comments: "",
    book_type: null,
    author_id: null,
    created_at: null,
    origin_book_id: null
  });

  const defaultReviewForm: ReviewFormType = cloneDeep(reviewForm.value);

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    {
      prop: "book_type",
      label: "内容类型",
      valueType: "select",
      options: storyTagOptions,
      formItemProps: {
        rules: {
          required: true,
          message: "内容类型不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "tags",
      label: "内容标签",
      valueType: "cascader",
      options: STORY_CATEGORY_CASCADE,
      formItemProps: {
        rules: {
          required: true,
          message: "内容标签不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        showAllLevels: true,
        props: {
          multiple: false,
          checkStrictly: false
        }
      }
    },
    {
      prop: "author_id",
      label: "用户id",
      valueType: "text"
    },
    {
      prop: "created_at",
      label: "提交时间",
      renderField(value: number) {
        return dayjs(value * 1000).format("YYYY-MM-DD HH:mm:ss");
      }
    },
    {
      prop: "previewContent",
      label: "正文",
      renderField() {
        return (
          <el-link
            type="primary"
            onClick={() => {
              // 使用命名路由生成URL，避免硬编码路径
              const url = router.resolve({
                name: "StoryContent",
                params: { id: reviewForm.value.id }
              }).href;

              // 打开新标签页
              window.open(url, "_blank");
            }}
          >
            查看原文
          </el-link>
        );
      }
    },
    {
      prop: "",
      hasLabel: false,
      renderField() {
        return <el-divider></el-divider>;
      }
    },
    {
      prop: "status",
      label: "审核",
      valueType: "radio",
      options: [
        {
          label: "通过",
          value: 3
        },
        {
          label: "拒绝",
          value: 2
        }
      ],
      formItemProps: {
        rules: {
          required: true,
          message: "审核结果为必填",
          trigger: "blur"
        }
      }
    },
    {
      prop: "comments",
      label: "备注",
      valueType: "textarea"
    }
  ];

  const reviewFormChange = (val, formItem) => {
    console.log(val, formItem);
  };

  /**
   * 编辑表单配置
   */
  const reviewFormConfig: PlusFormProps = {
    columns: editColumns,
    onChange: reviewFormChange,
    labelWidth: 100,
    labelPosition: "right"
  };

  return {
    reviewForm,
    editColumns,
    reviewFormConfig,
    reviewFormChange,
    defaultReviewForm
  };
};

export default useReviewForm;
