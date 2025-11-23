import { Status, Statuses } from "@/enums/common";
import type { PlusColumn, PlusFormProps } from "plus-pro-components";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { EditFormType } from "./type";

const useEditForm = () => {
  /**
   * 表单相关props
   */
  const editForm = ref<EditFormType>({
    id: null,
    name: "",
    address: "",
    status: Status.On
  });

  const defaultEditForm: EditFormType = cloneDeep(editForm.value);

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    {
      prop: "name",
      label: "名称",
      valueType: "input",
      formItemProps: {
        rules: {
          required: true,
          message: "名称不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "address",
      label: "地址",
      tableColumnProps: {
        showOverflowTooltip: true
      },
      formItemProps: {
        rules: {
          required: true,
          message: "地址不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "status",
      label: "状态",
      valueType: "switch",
      options: Statuses,
      fieldProps: {
        activeValue: Status.On,
        inactiveValue: Status.Off,
        inlinePrompt: true,
        width: 60,
        activeText: "开启",
        inactiveText: "禁用",
        style: {
          "--el-switch-off-color": "#ff4949"
        }
      }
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
