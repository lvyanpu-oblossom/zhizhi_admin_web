<template>
  <div>
    <el-card>
      <PlusSearch
        ref="searchRef"
        v-model="searchForm"
        :columns="searchColumns"
        :show-number="3"
        :row-props="{ gutter: 20 }"
        :col-props="{ span: 6 }"
        :searchLoading="loadingStatus"
        :default-values="defaultSearchForm"
        @search="handleSearch"
        @reset="handleReset"
      />
    </el-card>
    <el-card class="mt-3">
      <PlusTable
        ref="plusTableInstance"
        :columns="tableConfig"
        :table-data="tableData"
        :selectionTableColumnProps="{
          selectable: selectable
        }"
        :loading-status="loadingStatus"
        :pagination="{ total, modelValue: pageInfo, background: true }"
        :title-bar="titleBar"
        :action-bar="actionBarConfig"
        stripe
        @paginationChange="handlePaginationChange"
        @click-action="handleClickAction"
        @refresh="getList"
      >
        <!-- <template #toolbar>
          <el-button
            type="success"
            plain
            size="small"
            @click="handleApprove(getSelectionRows())"
          >
            批量通过
          </el-button>
          <el-button
            type="danger"
            plain
            size="small"
            @click="handleDecline(getSelectionRows())"
          >
            批量拒绝
          </el-button>
        </template> -->
      </PlusTable>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  type ButtonsCallBackParams,
  type FormChangeCallBackParams,
  type PlusTableInstance,
  type PageInfo,
  PlusSearch,
  PlusTable
} from "plus-pro-components";
import { ref } from "vue";
import useActionButton from "./utils/actionButton";
import type { TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";
import {
  apiApproveDigitalInvite,
  apiDeclineDigitalInvite,
  apiGetDigitalInviteList
} from "@/api/digital";
import { TableItemType } from "./utils/type";
import { DigitalInviteStatus } from "@/enums/digital";
import { utcToCst } from "@/utils/date";
import { ElMessageBox } from "element-plus";

defineOptions({
  name: "DigitalInvite"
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

const selectable = (row: TableItemType) => {
  return row.status === DigitalInviteStatus.Pending;
};

/** 表格实例 */
const plusTableInstance = ref<PlusTableInstance | null>(null);

/** 表格配置 */
const {
  tableConfig,
  titleBar,
  tableData,
  pageInfo,
  total,
  loadingStatus,
  switching
} = useAdminTable();

/** 表格操作栏配置 */
const { actionBarConfig } = useActionButton();

/**
 * 获取表格数据
 */
const getList = async () => {
  loadingStatus.value = true;
  try {
    const { page, pageSize } = pageInfo.value;
    const {
      timeRange: [start_time = 0, end_time = 0],
      ...rest
    } = searchForm.value;

    const params: Api.Digital.DigitalInvite.DigitalInviteListParams = {
      ...rest,
      start_time: Number(start_time) / 1000,
      end_time: Number(end_time) / 1000,
      page: page,
      page_size: pageSize
    };
    const { success, data } = await apiGetDigitalInviteList(params);
    if (!success) return;
    const { list = [], total: totalCount } = data;
    tableData.value = list.map(item => ({
      ...item,
      create_time: utcToCst(item.create_time),
      approve_time: utcToCst(item.approve_time),
      used_time: utcToCst(item.used_time)
    }));
    total.value = totalCount;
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
  buttonRow.code === "approve" && handleApprove([row]);
  buttonRow.code === "decline" && handleDecline([row]);
};

/**
 * 通过回调
 */
const handleApprove = async (rows: TableListType) => {
  if (rows.length === 0) {
    message("请选择要操作的数据", { type: "warning" });
    return;
  }

  const ids = rows.map(item => item.id);
  const { success } = await apiApproveDigitalInvite({ ids });
  if (!success) return;
  message("已通过！", { type: "success" });
  getList();
};

/**
 * 拒绝回调
 */
const handleDecline = async (rows: TableListType) => {
  if (rows.length === 0) {
    message("请选择要操作的数据", { type: "warning" });
    return;
  }

  const ids = rows.map(item => item.id);
  const { success } = await apiDeclineDigitalInvite({ ids });
  if (!success) return;
  message("已拒绝！", { type: "success" });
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
