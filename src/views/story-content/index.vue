<script setup lang="ts">
import { apiGetStoryContent } from "@/api/story";
import { cloneDeep } from "@pureadmin/utils";
import { ref } from "vue";
defineOptions({
  name: "StoryContent"
});

import { useRoute } from "vue-router";

const route = useRoute();

/**
 * loading状态
 */
const loading = ref(false);

/**
 * 内容信息
 */
const contentInfo = ref<Api.Story.Panda.GetStoryContentRes>();

/**
 * 获取内容信息
 */
const getStoryContent = async () => {
  loading.value = true;
  try {
    const { success, data } = await apiGetStoryContent({
      id: route.params.id as string
    });
    if (success) {
      contentInfo.value = cloneDeep(data);
    }
  } finally {
    loading.value = false;
  }
};

getStoryContent();

/**
 * 格式化内容
 */
const formatContent = (content: string) => {
  return content
    .split("\n")
    .filter(line => line.trim() !== "") // 过滤空行
    .map(line => `<p class="story-paragraph">${line}</p>`)
    .join("");
};
</script>

<template>
  <div class="w-[1200px] mx-auto pb-15 mt-10">
    <el-skeleton v-if="loading" :rows="25" animated />
    <div v-else>
      <h1 class="!mb-10 text-center !text-[#333]">{{ contentInfo?.name }}</h1>
      <ul>
        <li v-for="(item, index) in contentInfo?.chapters" :key="index">
          <h2 class="!mt-6 !text-[#333]">{{ item.title }}</h2>
          <div
            class="!mt-3 text-[#333] text-justify text-[15px]"
            v-html="formatContent(item.content)"
          />
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss">
.story-paragraph {
  margin-top: 18px;
  line-height: 1.8;
}
</style>
