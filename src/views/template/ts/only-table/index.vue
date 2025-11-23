<template>
  <div>
    <el-card>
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
    </el-card>
    <el-card class="mt-3">
      <PlusTable
        ref="plusTableInstance"
        :columns="tableConfig"
        :table-data="tableData"
        :loading-status="loadingStatus"
        :pagination="{ total, modelValue: pageInfo, background: true }"
        :title-bar="titleBar"
        has-index-column
        is-selection
        :action-bar="actionBarConfig"
        stripe
        @paginationChange="handlePaginationChange"
        @click-action="handleClickAction"
        @form-change="handleFormChange"
        @refresh="getList"
      >
        <template #toolbar>
          <el-button
            type="warning"
            plain
            @click="handleDel(getSelectionRows())"
          >
            删除
          </el-button>
        </template>
      </PlusTable>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import {
  type ButtonsCallBackParams,
  type FormChangeCallBackParams,
  type PlusDialogFormInstance,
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
import { message } from "@/utils/message";
import { Status } from "@/enums/common";
import {
  apiDelTemp,
  apiGetTempList,
  apiChangeTempStatus
} from "@/api/template";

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
    const params: Api.Temp.TempListParams = {
      data: searchForm.value,
      page: page,
      limit: pageSize
    };
    const { success, data } = await apiGetTempList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.list);
    total.value = data.total;
  } finally {
    loadingStatus.value = false;
  }
};

/**
 * 表格内表单change
 */
const handleFormChange = async (data: FormChangeCallBackParams) => {
  try {
    const {
      prop,
      row: { id },
      value
    } = data;
    if (prop === "status" && switching.value) {
      const { success } = await apiChangeTempStatus({
        id: id,
        status: value as Status
      });
      if (!success) return;
      message("修改成功！", { type: "success" });
      getList();
    }
  } finally {
    switching.value = false;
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
  buttonRow.code === "delete" && handleDel([row]);
};

/**
 * 删除回调
 */
const handleDel = async (rows: TableListType) => {
  if (rows.length === 0) {
    message("请选择要操作的数据", { type: "warning" });
    return;
  }
  const ids = rows.map(item => item.id);
  const { success } = await apiDelTemp(ids);
  if (!success) return;
  message("已删除！", { type: "success" });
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
