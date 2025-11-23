import type { PlusColumn, PlusFormProps } from "plus-pro-components";
import { computed, ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { EditFormType, TableItemType } from "./type";
import { ActivityShelfStatusEnum } from "@/enums/activity";
import type { PropsContentStatus } from "../components/ContentList/utils/type";

const useEditForm = ({
  showActivityContentList
}: {
  showActivityContentList: (
    row: TableItemType,
    contentType: PropsContentStatus
  ) => void;
}) => {
  /**
   * 表单相关props
   */
  const editForm = ref<EditFormType>({
    id: null,
    name: "",
    timeRange: [],
    from_time: "",
    to_time: "",
    sort: 0,
    description: "",
    status: ActivityShelfStatusEnum.OFF
  });

  const defaultEditForm: EditFormType = cloneDeep(editForm.value);

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    {
      prop: "name",
      label: "活动名称",
      valueType: "input",
      formItemProps: {
        rules: {
          required: true,
          message: "活动名称不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        showWordLimit: true,
        maxlength: 50
      }
    },
    {
      prop: "timeRange",
      label: "活动时间",
      valueType: "date-picker",
      fieldProps: {
        type: "datetimerange",
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        format: "YYYY-MM-DD HH:mm:ss",
        rangeSeparator: "至",
        startPlaceholder: "开始日期",
        endPlaceholder: "结束日期"
      },
      formItemProps: {
        rules: {
          required: true,
          message: "活动时间不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "sort",
      label: "活动排序",
      valueType: "input-number",
      tooltip: "请输入0-99之间的整数",
      fieldProps: {
        min: 0,
        max: 99,
        controlsPosition: "right",
        style: {
          width: "30%"
        }
      },
      formItemProps: {
        rules: {
          required: true,
          message: "活动排序不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "description",
      label: "活动简介",
      valueType: "textarea",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 500
      },
      formItemProps: {
        rules: {
          required: true,
          message: "活动简介不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "content",
      label: "活动内容",
      renderField() {
        return (
          <>
            <el-link
              type="primary"
              onClick={() =>
                showActivityContentList(
                  editForm.value as TableItemType,
                  "bound"
                )
              }
            >
              查看列表
            </el-link>
            <el-button
              class="!ml-4"
              type="primary"
              round
              onClick={() =>
                showActivityContentList(
                  editForm.value as TableItemType,
                  "unbound"
                )
              }
            >
              添加内容
            </el-button>
          </>
        );
      },
      hideInForm: computed(() => !editForm.value.id)
    }
  ];

  const editFormChange = (val, formItem) => {
    console.log(val, formItem);
  };

  /**
   * 编辑表单配置
   */
  const editFormConfig: PlusFormProps = {
    columns: editColumns,
    onChange: editFormChange,
    labelWidth: 100,
    labelPosition: "right"
  };

  return {
    editForm,
    editColumns,
    editFormConfig,
    editFormChange,
    defaultEditForm
  };
};

export default useEditForm;
