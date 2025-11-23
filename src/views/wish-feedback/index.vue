<template>
  <div>
    <!-- <el-card>
      <PlusSearch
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
      />
    </el-card> -->
    <el-card>
      <PlusTable
        ref="plusTableInstance"
        :columns="tableConfig"
        :table-data="tableData"
        :loading-status="loadingStatus"
        :pagination="{ total, modelValue: pageInfo, background: true }"
        :title-bar="titleBar"
        stripe
        @paginationChange="handlePaginationChange"
        @click-action="handleClickAction"
        @refresh="getList"
      />
    </el-card>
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
import type { TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { apiGetWishList } from "@/api/wish-feedback";
import { utcToCst } from "@/utils/date";

defineOptions({
  name: "GenerateCharacter"
});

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
const { actionBarConfig } = useActionButton();

/**
 * 获取表格数据
 */
const getList = async () => {
  loadingStatus.value = true;
  try {
    const { page, pageSize } = pageInfo.value;
    const params: Api.WishFeedback.GetWishListParams = {
      app_id: "zhizhi",
      type: "wish",
      page: page,
      page_size: pageSize
    };
    const { success, data } = await apiGetWishList(params);
    if (!success) return;
    tableData.value = (cloneDeep(data.data ?? []) as TableListType).map(
      item => ({
        ...item,
        wish_time: utcToCst(item.wish_time)
      })
    );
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
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

getList();
</script>
