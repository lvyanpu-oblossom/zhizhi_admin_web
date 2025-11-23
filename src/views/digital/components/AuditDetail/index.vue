<script setup lang="tsx">
import { PlusColumn, PlusForm } from "plus-pro-components";
import { ref } from "vue";
import { TableItemType } from "../../utils/type";
import { ElImage, ElMessageBox } from "element-plus";

defineOptions({
  name: "AuditDetail"
});

const props = defineProps({
  unAuditList: {
    type: Array as () => TableItemType[]
  },
  index: {
    type: Number
  }
});

/**
 * 定义 事件
 */
const emits = defineEmits<{
  // 事件1: invalid
  (e: "invalid", row: TableItemType, fn: () => void): void;
  // 事件2: auditPassed
  (e: "auditPassed", row: TableItemType, fn: () => void): void;
}>();

const editFormRef = ref();

const currentIndex = ref(props.index);

const editForm = ref(props.unAuditList[currentIndex.value]);

const editColumns: PlusColumn[] = [
  {
    prop: "character_name",
    label: "角色名",
    valueType: "text"
  },
  {
    prop: "source",
    label: "数据来源",
    valueType: "text"
  },
  {
    prop: "audio",
    label: "角色音频",
    renderField(value) {
      const fullUrl =
        import.meta.env.VITE_OSS_DOMAIN +
        "/character_timbres/" +
        value +
        ".mp3";
      return (
        <div>
          <audio src={fullUrl} controls />
        </div>
      );
    }
  },
  {
    prop: "image",
    label: "角色形象",
    renderField(value, onChange, props) {
      const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
      return value ? (
        <ElImage
          style={{ width: "150px" }}
          src={fullUrl}
          fit="contain"
          preview-src-list={[fullUrl]}
          previewTeleported={true}
        />
      ) : (
        "--"
      );
    }
  }
];

const btnLoading = ref(false);

/**
 * 作废
 */
const handleInvalid = async () => {
  ElMessageBox.confirm("确定作废吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning"
  }).then(() => {
    btnLoading.value = true;
    emits("invalid", editForm.value, () => {
      btnLoading.value = false;
      handleChangeCurrentAuditData();
    });
  });
};

/**
 * 审核通过
 */
const handleAuditPassed = async () => {
  ElMessageBox.confirm("确定审核通过吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning"
  }).then(() => {
    btnLoading.value = true;
    emits("auditPassed", editForm.value, () => {
      btnLoading.value = false;
      handleChangeCurrentAuditData();
    });
  });
};

/**
 * 审核通过或者作废后，切换到下一个未审核的角色
 * 如果当前角色是最后一个，切换到第一个
 */
const handleChangeCurrentAuditData = () => {
  if (props.unAuditList.length > 0) {
    if (currentIndex.value === props.unAuditList.length - 1) {
      currentIndex.value = 0;
    } else {
      currentIndex.value++;
    }
    editForm.value = props.unAuditList[currentIndex.value];
  }
};

const isTestAsr = ref(import.meta.env.VITE_TEST_ASR);
</script>

<template>
  <div class="w-full h-full flex">
    <template v-if="props.unAuditList.length > 0">
      <div class="w-2/5 h-full">
        <iframe
          :key="editForm?.digital_id"
          :src="`http://digital-zhizhi.xiongmao.co?id=${editForm?.digital_id}&voice=${editForm?.audio}&test=${isTestAsr == 'true'}&model=${editForm?.model || 'B'}`"
          class="w-full h-full"
          frameborder="0"
        />
      </div>
      <div
        v-loading="btnLoading"
        class="flex-1 h-full border-l-[1px] ml-3 border-l-[#E4E7ED] flex flex-col"
      >
        <PlusForm
          ref="editFormRef"
          v-model="editForm"
          class="flex-1 flex-shrink-0 pl-20"
          :columns="editColumns"
          :rowProps="{ gutter: 20 }"
          :labelWidth="100"
          labelPosition="left"
        >
          <template #footer>
            <div class="mt-20 flex-1 !ml-20">
              <el-button type="danger" @click="handleInvalid"> 作废 </el-button>
              <el-button
                type="primary"
                class="!ml-10"
                @click="handleAuditPassed"
              >
                审核通过
              </el-button>
            </div>
          </template>
        </PlusForm>
        <ElDivider />
        <div class="flex justify-center mb-6">
          <el-button
            plain
            :disabled="currentIndex === 0"
            @click="
              () => {
                currentIndex--;
                editForm = props.unAuditList[currentIndex];
              }
            "
          >
            上一个
          </el-button>
          <el-button
            type="primary"
            plain
            class="!ml-10"
            :disabled="currentIndex === props.unAuditList.length - 1"
            @click="
              () => {
                currentIndex++;
                editForm = props.unAuditList[currentIndex];
              }
            "
          >
            下一个
          </el-button>
        </div>
      </div>
    </template>
    <el-empty v-else description="暂无未审核数据" class="w-full h-full" />
  </div>
</template>
