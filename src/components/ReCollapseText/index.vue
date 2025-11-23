<template>
  <div class="collapse-text-container">
    <div
      ref="textContainer"
      class="text-content"
      :style="textStyle"
      v-html="content"
    />
    <button
      v-if="showToggle"
      class="toggle-btn"
      :style="toggleBtnStyle"
      @click="toggleExpand"
    >
      {{ isExpanded ? "收起" : "展开" }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUpdated, computed } from "vue";
import { CSSProperties } from "vue"; // 添加CSSProperties导入

defineOptions({
  name: "ReCollapseText"
});

const props = defineProps({
  /** 要显示的HTML内容 */
  content: {
    type: String,
    required: true
  },
  /** 最大显示行数 */
  maxLines: {
    type: Number,
    default: 3
  },
  /** 行高(单位：px) */
  lineHeight: {
    type: Number,
    default: 24
  }
});

const textContainer = ref<HTMLDivElement | null>(null);
const isExpanded = ref(false);
const hasOverflow = ref(false);
const containerHeight = ref(0);

// 计算文本容器样式 - 修复类型错误
const textStyle = computed<CSSProperties>(() => ({
  lineHeight: `${props.lineHeight}px`,
  maxHeight: isExpanded.value
    ? `${containerHeight.value}px` // 使用实际内容高度替代none
    : `${props.maxLines * props.lineHeight}px`,
  overflow: "hidden",
  position: "relative" as const,
  display: "-webkit-box" as const,
  "-webkit-line-clamp": isExpanded.value ? "none" : props.maxLines,
  "-webkit-box-orient": "vertical" as const,
  transition: "max-height 0.2s ease-in-out" // 显式声明过渡效果
}));

// 计算展开/收起按钮样式 - 同样添加类型声明
const toggleBtnStyle = computed<CSSProperties>(() => ({
  marginLeft: "4px",
  color: "#409EFF",
  backgroundColor: "transparent",
  border: "none",
  padding: "0 4px",
  cursor: "pointer",
  fontSize: "inherit",
  lineHeight: "inherit"
}));

// 是否显示切换按钮
const showToggle = computed(() => hasOverflow.value);

// 切换展开/收起状态
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

// 检查文本是否溢出
const checkOverflow = () => {
  if (!textContainer.value) return;

  // 创建隐藏的克隆元素计算实际高度
  const clone = document.createElement("div");
  clone.innerHTML = props.content;
  clone.style.cssText = `
    position: absolute;
    visibility: hidden;
    height: auto;
    width: ${textContainer.value.offsetWidth}px;
    line-height: ${props.lineHeight}px;
    font-size: inherit;
    white-space: normal;
  `;
  document.body.appendChild(clone);

  // 计算原始容器高度和克隆元素高度
  const originalHeight = props.maxLines * props.lineHeight;
  const cloneHeight = clone.offsetHeight;

  // 判断是否溢出
  hasOverflow.value = cloneHeight > originalHeight;
  containerHeight.value = cloneHeight;

  document.body.removeChild(clone);
};

onMounted(checkOverflow);
onUpdated(checkOverflow);
</script>

<style scoped>
.collapse-text-container {
  display: inline-flex;
  align-items: flex-end;
  max-width: 100%;
}

.text-content {
  transition: max-height 0.3s ease;
}

/* 解决行内按钮可能导致的布局问题 */
.toggle-btn {
  flex-shrink: 0;
}

/* 修复按钮可能被文本遮挡的问题 */
.toggle-btn:focus {
  outline: none;
}
</style>
