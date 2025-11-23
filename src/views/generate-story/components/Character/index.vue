<template>
  <div>
    <!-- <el-card> -->
    <PlusTable
      ref="plusTableInstance"
      :columns="tableConfig"
      :table-data="tableData"
      :title-bar="titleBar"
      :action-bar="hasTool ? actionBarConfig : false"
      stripe
      @click-action="handleClickAction"
    />
    <!-- </el-card> -->
  </div>
</template>

<script setup lang="ts">
import {
  type ButtonsCallBackParams,
  type PlusTableInstance,
  PlusTable
} from "plus-pro-components";
import { ref } from "vue";
import useActionButton from "./utils/actionButton";
import useAdminTable from "./utils/table";
import { CharacterItem } from "../../utils/type";
import { message } from "@/utils/message";
import { apiPublishDigital } from "@/api/digital";

defineOptions({
  name: "GenerateCharacter"
});

const props = defineProps({
  tableData: {
    type: Array as PropType<CharacterItem[]>,
    default: () => []
  },
  hasTool: {
    type: Boolean,
    default: false
  }
});

const emits = defineEmits<{
  (e: "publish-success", row: CharacterItem): void;
}>();

/** 表格实例 */
const plusTableInstance = ref<PlusTableInstance | null>(null);

/** 表格配置 */
const { tableConfig, titleBar } = useAdminTable(props.hasTool);

/** 表格操作栏配置 */
const { actionBarConfig } = useActionButton();

/**
 * 表格操作栏点击事件
 */
const handleClickAction = (data: ButtonsCallBackParams) => {
  const {
    buttonRow: { code },
    row
  } = data;
  if (code === "publish") {
    handlePublish(row as CharacterItem);
  }
};

/**
 * 发布数字人
 */
const handlePublish = async (row: CharacterItem) => {
  const {
    storyId,
    storyName,
    characterName,
    characterBackgroundImage,
    characterAudio,
    characterId
  } = row;
  const postData = {
    character_id: characterId,
    story_id: storyId,
    story_name: storyName,
    character_name: characterName,
    audio: characterAudio,
    image: characterBackgroundImage
  };
  const { success } = await apiPublishDigital(postData);
  if (success) {
    message("发布成功", {
      type: "success"
    });
    emits("publish-success", row);
  }
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): CharacterItem[] => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};
</script>
