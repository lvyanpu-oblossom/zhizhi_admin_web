import type { PlusColumn } from "plus-pro-components";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import type { EditFormType } from "./type";

import {
  ElIcon,
  ElUpload,
  ElSelect,
  ElOption,
  type UploadRequestOptions
} from "element-plus";
import { message } from "@/utils/message";
import { IconifyIconOnline } from "@/components/ReIcon";
import { apiUploadImage } from "@/api/common";

import ImgCutterDialog from "../components/ImgCutterDialog";
import { apiGetAgentSimpleList } from "@/api/agent";

import { apiGetPersonaSimpleList } from "@/api/persona";

import { apiGetBgmSimpleList } from "@/api/bgm";

const useEditForm = () => {
  const loading = ref(false);

  const cropperVisible = ref(false);
  const selectedImageUrl = ref("");
  const tempFile = ref<File | null>(null);

  /**
   * 表单相关props
   */
  const editForm = ref<EditFormType>({
    id: null,
    work_id: null,
    cover: "",
    video_path: "",
    name: "",
    answer: "",
    question: "",
    description: "",
    round: null,

    agent_id: null,
    agent_name: "",
    persona_id: null,
    persona_name: "",
    bgm_id: [],
    bgm_name: ""
  });

  const defaultEditForm: EditFormType = cloneDeep(editForm.value);

  // 处理裁剪确认
  const handleCropperConfirm = async (blob: Blob) => {
    try {
      loading.value = true;

      // 将blob转换为File对象
      const file = new File(
        [blob],
        tempFile.value?.name || "cropped-image.png",
        {
          type: blob.type
        }
      );

      const formData = new FormData();
      formData.append("file", file);
      formData.append("file_key", "banner");
      formData.append("file_type", file.type);

      const res = await apiUploadImage(formData);

      if (res.success || res.data?.url) {
        message("上传成功", { type: "success" });
        const url = res.data?.url ?? "";
        editForm.value.cover = url;
        // 这里需要获取当前的onChange函数，暂时先这样处理
        return url;
      } else {
        message("上传失败", { type: "error" });
        return null;
      }
    } catch (_error) {
      message("上传失败", { type: "error" });
      console.error("上传失败", _error);
      return null;
    } finally {
      loading.value = false;
      tempFile.value = null;
      selectedImageUrl.value = "";
    }
  };

  // 处理文件选择，转换为URL用于裁剪
  const handleFileSelect = (file: File) => {
    console.log("handleFileSelect 被调用，文件:", file.name);
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => {
        const result = e.target?.result as string;
        console.log("FileReader 读取完成，结果长度:", result?.length || 0);
        if (result) {
          selectedImageUrl.value = result;
          tempFile.value = file;
          console.log("设置 selectedImageUrl.value，长度:", result.length);
          resolve(result);
        } else {
          reject(new Error("文件读取失败"));
        }
      };
      reader.onerror = () => {
        console.error("FileReader 读取失败");
        reject(new Error("文件读取失败"));
      };
      reader.readAsDataURL(file);
    });
  };

  const agent_idoptions: Ref<OptionsRow[]> = ref([]);

  /**
   * 获取Options数据
   */
  const getagent_idOptions = async () => {
    try {
      const params: Api.Agent.AgentPageParams = {
        page_no: 1,
        page_size: 1000,
        all_option: 0
      };
      const { success, data } = await apiGetAgentSimpleList(params);
      if (!success) return;
      agent_idoptions.value = cloneDeep(data.list ?? []);
    } finally {
    }
  };

  getagent_idOptions();

  const persona_idoptions: Ref<OptionsRow[]> = ref([]);

  /**
   * 获取Options数据
   */
  const getpersona_idOptions = async (agentId?: number | null) => {
    try {
      const params: any = {
        page_no: 1,
        page_size: 1000,
        all_option: 0
      };

      // 如果传入了agentId，则作为过滤条件
      if (agentId) {
        params.agent_id = agentId;
      }

      const { success, data } = await apiGetPersonaSimpleList(params);
      if (!success) return;
      persona_idoptions.value = cloneDeep(data.list ?? []);
    } finally {
    }
  };

  getpersona_idOptions();
  const bgmoptions: Ref<OptionsRow[]> = ref([]);

  /**
   * 获取Options数据
   */
  const getbgmOptions = async () => {
    try {
      const params: Api.Bgm.BgmPageParams = {
        page_no: 1,
        page_size: 1000,
        all_option: 0
      };
      const { success, data } = await apiGetBgmSimpleList(params);
      if (!success) return;
      bgmoptions.value = cloneDeep(data.list ?? []);
    } finally {
    }
  };

  getbgmOptions();

  /**
   * 编辑相关列展示
   */
  const editColumns: PlusColumn[] = [
    // {
    //   prop: "work_id",
    //   label: "智能体ID",
    //   valueType: "input-number",
    //   fieldProps: {
    //     min: 0,
    //     max: 999999,
    //     precision: 0,
    //     step: 1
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
      label: "海龟汤名称",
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
      prop: "cover",
      label: "海龟汤封面",
      renderField(value, onChange) {
        return (
          <div>
            <ElUpload
              class="banner-uploader"
              name="multipartFile"
              accept=".png,.jpg,.jpeg"
              show-file-list={false}
              before-upload={async (file: File) => {
                console.log("开始文件选择:", file.name);
                const isLt3M = file.size / 1024 / 1024 < 3;
                if (!isLt3M) {
                  message("上传图片大小不能超过 3MB!", { type: "error" });
                  return false;
                }

                try {
                  console.log("开始读取文件");
                  const imageUrl = await handleFileSelect(file);
                  console.log("文件读取完成，URL长度:", imageUrl.length);
                  console.log("设置 cropperVisible.value = true");
                  cropperVisible.value = true;
                  console.log(
                    "cropperVisible.value 现在是:",
                    cropperVisible.value
                  );
                } catch (error) {
                  console.error("文件读取失败:", error);
                  message("文件读取失败", { type: "error" });
                }

                return false; // 阻止自动上传
              }}
              http-request={async (option: UploadRequestOptions) => {
                try {
                  loading.value = true;
                  const { file, onSuccess } = option;

                  const formData = new FormData();
                  formData.append("file", file);
                  formData.append("file_key", "turtle_soups");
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
                    建议上传宽高比为1:2（720*1440px），格式为 png, jpg, jpeg
                    的文件
                  </div>
                )
              }}
            >
              {value ? (
                <img
                  src={import.meta.env.VITE_OSS_DOMAIN + value}
                  style={{ width: "100px" }}
                />
              ) : (
                <ElIcon class="banner-uploader-icon">
                  <IconifyIconOnline icon="ep:plus" />
                </ElIcon>
              )}
            </ElUpload>

            <ImgCutterDialog
              visible={cropperVisible.value}
              onUpdate:visible={(val: boolean) => (cropperVisible.value = val)}
              imageUrl={selectedImageUrl.value}
              aspectRatio={1 / 2}
              onConfirm={async (blob: Blob) => {
                const url = await handleCropperConfirm(blob);
                if (url) {
                  onChange(url);
                }
              }}
              onCancel={() => {
                tempFile.value = null;
                selectedImageUrl.value = "";
              }}
            />
          </div>
        );
      },
      formItemProps: {
        rules: {
          required: false,
          message: "海龟汤封面不能为空",
          trigger: "blur"
        }
      }
    },

    {
      prop: "video_path",
      label: "海龟汤视频",
      renderField(value, onChange) {
        return (
          <ElUpload
            class="banner-uploader"
            name="multipartFile"
            accept=".mp4"
            show-file-list={false}
            v-loading={loading.value}
            on-success={response => {
              const { success, data } = response;
              if (success) {
                message("上传成功", { type: "success" });
                editForm.value.video_path = data?.url ?? "";
                onChange(data?.url ?? "");
                return;
              }
              message("上传失败", { type: "error" });
              return false;
            }}
            before-upload={(file: File) => {
              const isLt3M = file.size / 1024 / 1024 < 300;
              if (!isLt3M) {
                message("上传文件大小不能超过 300 MB!", { type: "error" });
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
                <div class="el-upload__tip">建议上传格式为 mp4 的文件</div>
              )
            }}
          >
            {value ? (
              <video
                src={import.meta.env.VITE_OSS_DOMAIN + value}
                style={{ width: "100px" }}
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
          required: false,
          message: "海龟汤视频不能为空",
          trigger: "blur"
        }
      }
    },

    {
      prop: "answer",
      label: "汤底",
      valueType: "textarea",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 2000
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
      valueType: "textarea",
      fieldProps: {
        rows: 4,
        showWordLimit: true,
        maxlength: 2000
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
      prop: "description",
      label: "描述",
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
      prop: "round",
      label: "轮次",
      valueType: "input-number",
      fieldProps: {
        min: 0,
        max: 999999,
        precision: 0,
        step: 1
      },
      formItemProps: {
        rules: {
          required: false,
          message: "不能为空",
          trigger: "blur"
        }
      }
    },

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

    {
      prop: "agent_id",
      label: "智能体",
      width: 120,
      // valueType: 'select',
      // options: computed(() => agent_idoptions.value)
      valueType: "custom",
      renderField: (value, onChange) => {
        return (
          <ElSelect
            modelValue={value || ""}
            // onChange={val => {
            //   // 限制最多选择3个
            //   if (Array.isArray(val) && val.length <= 3) {
            //     onChange(val);
            //   }
            // }}
            onChange={async val => {
              onChange(val);
              // 当智能体值变化时，重新获取面具列表
              await getpersona_idOptions(val);
              // 清空当前选择的面具
              editForm.value.persona_id = null;

              // 将选中的智能体名称填充到 agent_name 字段
              if (val) {
                const selectedAgent = agent_idoptions.value.find(
                  option => option.value === val
                );
                if (selectedAgent) {
                  editForm.value.agent_name = selectedAgent.label;
                }
              } else {
                // 如果清空选择，也清空 agent_name
                editForm.value.agent_name = "";
              }
            }}
            filterable={true}
            placeholder="请选择智能体"
            style={{ width: "100%" }}
          >
            {agent_idoptions.value.map((option: any) => (
              <ElOption
                key={option.value}
                label={option.label}
                value={option.value}
              />
            ))}
          </ElSelect>
        );
      }
    },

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

    {
      prop: "persona_id",
      label: "面具",
      width: 120,
      // valueType: "select",
      // options: computed(() => persona_idoptions.value)
      valueType: "custom",
      renderField: (value, onChange) => {
        return (
          <ElSelect
            modelValue={value || ""}
            // onChange={val => {
            //   // 限制最多选择3个
            //   if (Array.isArray(val) && val.length <= 3) {
            //     onChange(val);
            //   }
            // }}
            onChange={async val => {
              onChange(val);

              // 将选中的智能体名称填充到 agent_name 字段
              if (val) {
                const selectedAgent = persona_idoptions.value.find(
                  option => option.value === val
                );
                if (selectedAgent) {
                  editForm.value.persona_name = selectedAgent.label;
                }
              } else {
                // 如果清空选择，也清空 agent_name
                editForm.value.persona_name = "";
              }
            }}
            filterable={true}
            placeholder="请选择面具"
            style={{ width: "100%" }}
          >
            {persona_idoptions.value.map((option: any) => (
              <ElOption
                key={option.value}
                label={option.label}
                value={option.value}
              />
            ))}
          </ElSelect>
        );
      }
    },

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

    {
      prop: "bgm_id",
      label: "背景音乐",
      width: 120,
      valueType: "custom",
      renderField: (value, onChange) => {
        return (
          <ElSelect
            modelValue={value || ""}
            onChange={val => {
              // 限制最多选择3个
              if (Array.isArray(val) && val.length <= 3) {
                onChange(val);
              }
            }}
            filterable={true}
            multiple={true}
            multipleLimit={3}
            placeholder="请选择背景音乐"
            style={{ width: "100%" }}
          >
            {bgmoptions.value.map((option: any) => (
              <ElOption
                key={option.value}
                label={option.label}
                value={option.value}
              />
            ))}
          </ElSelect>
        );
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
