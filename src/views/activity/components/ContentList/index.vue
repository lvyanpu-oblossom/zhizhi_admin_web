<template>
  <div>
    <!-- <el-card> -->
    <!-- <PlusSearch
      ref="searchRef"
      v-model="searchForm"
      :columns="searchColumns"
      :show-number="5"
      :row-props="{ gutter: 20 }"
      :col-props="{ span: 4 }"
      :searchLoading="loadingStatus"
      :default-values="defaultSearchForm"
      @search="handleSearch"
      @reset="handleReset"
    /> -->
    <!-- </el-card> -->
    <!-- <el-card> -->
    <PlusTable
      ref="plusTableInstance"
      :columns="tableConfig"
      :table-data="tableData"
      :loading-status="loadingStatus"
      :pagination="{ total, modelValue: pageInfo, background: true }"
      :title-bar="titleBar"
      :action-bar="actionBarConfig"
      :is-selection="true"
      stripe
      :selection-table-column-props="{
        selectable: (row: TableListType[number], index: number) => {
          return row.id !== 1;
        }
      }"
      @paginationChange="handlePaginationChange"
      @click-action="handleClickAction"
      @refresh="getList"
    >
      <template #title>
        <PlusSearch
          v-if="props.contentType === 'unbound'"
          ref="searchRef"
          v-model="searchForm"
          class="!w-[300px]"
          :columns="searchColumns"
          :show-number="5"
          :row-props="{ gutter: 20 }"
          :col-props="{ span: 16 }"
          :searchLoading="loadingStatus"
          :default-values="defaultSearchForm"
          :has-footer="true"
          :has-reset="false"
          @search="handleSearch"
          @reset="handleReset"
        />
      </template>
      <template #toolbar>
        <el-button
          v-if="props.contentType === 'bound'"
          type="warning"
          plain
          @click="handleRemove(getSelectionRows())"
        >
          批量移除
        </el-button>
        <el-button
          v-if="props.contentType === 'unbound'"
          type="primary"
          plain
          @click="handleAdd(getSelectionRows())"
        >
          批量添加
        </el-button>
      </template>
    </PlusTable>
    <!-- </el-card> -->
  </div>
</template>

<script setup lang="ts">
import {
  type ButtonsCallBackParams,
  type PlusTableInstance,
  type PageInfo,
  PlusSearch,
  PlusTable
} from "plus-pro-components";
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import useActionButton from "./utils/actionButton";
import type { PropsContentStatus, TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";

import {
  apiAddActivityContent,
  apiBottomActivityContent,
  apiGetActivityContentList,
  apiRemoveActivityContent,
  apiTopActivityContent
} from "@/api/activity";
import { TableItemType } from "../../utils/type";

defineOptions({
  name: "ActivityContentList"
});

const props = defineProps<{
  activeInfo: TableItemType;
  contentType: PropsContentStatus;
}>();

/**
 * 搜索表单配置
 */
const { searchForm, searchColumns, defaultSearchForm } = useSearch();

/**
 * 重置回调
 */
const handleReset = () => {
  pageInfo.value.page = 1;
  getList();
};

/**
 * 搜索回调
 */
const handleSearch = () => {
  pageInfo.value.page = 1;
  getList();
};

/** 表格实例 */
const plusTableInstance = ref<PlusTableInstance | null>(null);

/** 表格配置 */
const { tableConfig, titleBar, tableData, pageInfo, total, loadingStatus } =
  useAdminTable();

/** 表格操作栏配置 */
const { actionBarConfig } = useActionButton({
  contentType: props.contentType,
  total,
  pageInfo,
  tableData
});

/**
 * 获取表格数据
 */
const getList = async () => {
  loadingStatus.value = true;
  try {
    const { page, pageSize } = pageInfo.value;
    const params: Api.Activity.GetActivityContentListParams = {
      page_no: page,
      page_size: pageSize,
      activity_id: props.activeInfo?.id,
      type: props.contentType === "bound" ? "include" : "exclude",
      ...searchForm.value
    };
    const { success, data } = await apiGetActivityContentList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.works ?? []);
    total.value = data.total;
  } finally {
    loadingStatus.value = false;
  }
};

/**
 * 分页组件change
 */
const handlePaginationChange = (_pageInfo: PageInfo) => {
  pageInfo.value = _pageInfo;
  getList();
};

/**
 * 表格操作栏点击事件
 */
const handleClickAction = (data: ButtonsCallBackParams) => {
  const { buttonRow } = data;
  const row = data.row as TableListType[number];
  buttonRow.code === "remove" && handleRemove([row]);
  buttonRow.code === "top" && handleTop(row);
  buttonRow.code === "bottom" && handleBottom(row);
  buttonRow.code === "add" && handleAdd([row]);
};

/**
 * 置顶回调
 */
const handleTop = async (row: TableListType[number]) => {
  const { success } = await apiTopActivityContent({
    activity_id: props.activeInfo?.id,
    work_id: row.id
  });
  if (!success) return;
  message("已置顶！", { type: "success" });
  getList();
};

/**
 * 置底回调
 */
const handleBottom = async (row: TableListType[number]) => {
  const { success } = await apiBottomActivityContent({
    activity_id: props.activeInfo?.id,
    work_id: row.id
  });
  if (!success) return;
  message("已置底！", { type: "success" });
  getList();
};

/**
 * 删除回调
 */
const handleRemove = async (rows: TableListType) => {
  if (rows.length === 0) {
    message("请选择要移除的内容！", { type: "warning" });
    return;
  }
  const ids = rows.map(item => item.id);
  const { success } = await apiRemoveActivityContent({
    activity_id: props.activeInfo?.id,
    works: ids
  });
  if (!success) return;
  message("已移除！", { type: "success" });
  getList();
};

/**
 * 添加回调
 */
const handleAdd = async (rows: TableListType) => {
  if (rows.length === 0) {
    message("请选择要添加的内容！", { type: "warning" });
    return;
  }
  const ids = rows.map(item => item.id);
  const { success } = await apiAddActivityContent({
    activity_id: props.activeInfo?.id,
    works: ids
  });
  if (!success) return;
  message("已添加！", { type: "success" });
  getList();
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

getList();
</script>
