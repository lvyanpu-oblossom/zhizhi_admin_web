import type { PlusColumn, PlusFormProps } from "plus-pro-components";
import { computed, ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { EditFormType } from "./type";
import { ActivityShelfStatusEnum } from "@/enums/activity";
import { BannerTypeEnum, bannerTypeOptions } from "@/enums/banner";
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
    name: "",
    cover: "",
    link_url: "",
    type: BannerTypeEnum.H5,
    sort: 0,
    from_time: "",
    to_time: "",
    timeRange: [],
    activity_id: null,
    status: ActivityShelfStatusEnum.ON
  });

  const defaultEditForm: EditFormType = cloneDeep(editForm.value);

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    {
      prop: "cover",
      label: "banner图",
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
          message: "banner图不能为空",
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
        maxlength: 50
      }
    },
    {
      prop: "timeRange",
      label: "时间",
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
      label: "排序",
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
          message: "排序不能为空",
          trigger: "blur"
        }
      }
    },
    {
      prop: "type",
      label: "发布形式",
      valueType: "radio",
      options: bannerTypeOptions,
      formItemProps: {
        rules: {
          required: true,
          message: "发布形式不能为空",
          trigger: "change"
        }
      }
    },
    {
      prop: "link_url",
      label: "H5链接",
      valueType: "input",
      formItemProps: {
        rules: {
          required: true,
          message: "链接不能为空",
          trigger: "blur"
        }
      },
      hideInForm: computed(() => editForm.value.type !== BannerTypeEnum.H5)
    },
    {
      prop: "activity_id",
      label: "活动ID",
      valueType: "input-number",
      formItemProps: {
        rules: {
          required: true,
          message: "活动ID不能为空",
          trigger: "blur"
        }
      },
      fieldProps: {
        controlsPosition: "right",
        style: {
          width: "30%"
        }
      },
      hideInForm: computed(
        () => editForm.value.type !== BannerTypeEnum.ACTIVITY
      )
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
