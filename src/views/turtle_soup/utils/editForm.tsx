import type { PlusColumn, PlusFormProps } from "plus-pro-components";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { EditFormType } from "./type";
import { ShelveStatus, ShelveStatuses } from "@/enums/common";
import { ElIcon, ElUpload, type UploadRequestOptions } from "element-plus";
import { message } from "@/utils/message";
import { IconifyIconOnline } from "@/components/ReIcon";
import { apiUploadImage } from "@/api/common";

const useEditForm = () => {
  const loading = ref(false);

  /**
   * 表单相关props
   */
  const editForm = ref<EditFormType>({
    id: null,
    work_id: null,
    name: "",
    cover: "",
    question: "",
    answer: "",
    round: 10,
    description: "",
    status: ShelveStatus.Down
  });

  const defaultEditForm: EditFormType = cloneDeep(editForm.value);

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    {
      prop: "cover",
      label: "封面",
      renderField(value, onChange) {
        return (
          <ElUpload
            class="banner-uploader"
            name="multipartFile"
            accept=".png,.jpg,.jpeg"
            show-file-list={false}
            v-loading={loading.value}
            on-success={response => {
              const { success, data } = response;
              if (success || data?.url) {
                message("上传成功", { type: "success" });
                editForm.value.cover = data?.url ?? "";
                onChange(data?.url ?? "");
                return;
              }
              message("上传失败", { type: "error" });
              return false;
            }}
            before-upload={(file: File) => {
              const isLt3M = file.size / 1024 / 1024 < 3;
              if (!isLt3M) {
                message("上传图片大小不能超过 3MB!", { type: "error" });
                return false;
              }
              return true;
            }}
            http-request={async (option: UploadRequestOptions) => {
              try {
                loading.value = true;
                const { file, onSuccess } = option;

                const formData = new FormData();
                formData.append("file", file);
                formData.append("file_key", "banner");
                formData.append("file_type", file.type);

                const res = await apiUploadImage(formData);

                onSuccess(res);
              } finally {
                loading.value = false;
              }
            }}
            v-slots={{
              tip: () => (
                <div class="el-upload__tip">
                  建议上传宽高比为21：9（354*152px），格式为PNG\JPG\JPEG的文件
                </div>
              )
            }}
          >
            {value ? (
              <img
                src={import.meta.env.VITE_OSS_DOMAIN + value}
                class="banner !w-full !h-full !object-contain"
              />
            ) : (
              <ElIcon class="banner-uploader-icon">
                <IconifyIconOnline icon="ep:plus" />
              </ElIcon>
            )}
          </ElUpload>
        );
      },
      formItemProps: {
        rules: {
          required: true,
          message: "封面不能为空",
          trigger: "blur"
        }
      }
    },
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
      },
      fieldProps: {
        showWordLimit: true,
        maxlength: 200
      }
    },
    {
      prop: "description",
      label: "简介",
      valueType: "input",
      formItemProps: {
        rules: {
          required: true,
          message: "简介不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        showWordLimit: true,
        maxlength: 200
      }
    },
    {
      prop: "question",
      label: "汤面",
      valueType: "textarea",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 500
      },
      formItemProps: {
        rules: {
          required: true,
          message: "汤面不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "answer",
      label: "汤底",
      valueType: "input",
      formItemProps: {
        rules: {
          required: true,
          message: "汤底不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        showWordLimit: true,
        maxlength: 50
      }
    },
    {
      prop: "round",
      label: "轮次",
      valueType: "input-number",
      fieldProps: {},
      formItemProps: {
        rules: {
          required: true,
          message: "轮次不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "status",
      label: "上架状态",
      valueType: "select",
      options: ShelveStatuses,
      formItemProps: {
        rules: {
          required: true,
          message: "上架状态不能为空",
          trigger: "blur"
        }
      },
      hideInForm: true
    },
    {
      prop: "work_id",
      label: "work_id",
      valueType: "input-number",
      hideInForm: true
    },
    {
      prop: "id",
      label: "id",
      valueType: "input-number",
      hideInForm: true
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
