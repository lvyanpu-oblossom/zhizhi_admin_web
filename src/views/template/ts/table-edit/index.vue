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
        @form-change="handleFormChange"
        @refresh="getList"
      >
        <template #toolbar>
          <el-button
            type="primary"
            @click="handleAdd(plusTableInstance, addCallBack)"
          >
            新建
          </el-button>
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
import {
  apiAddTemp,
  apiDelTemp,
  apiGetTempList,
  apiUpdateTemp
} from "@/api/template";
import { Status } from "@/enums/common";

defineOptions({
  name: "TempTableEdit"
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

/**
 * 获取表格数据
 */
const getList = async () => {
  if (hasEditStatusRow()) return;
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
  const { prop, index, value } = data;

  tableData.value[index][prop] = cloneDeep(value);
};

/**
 * 分页组件change
 */
const handlePaginationChange = (_pageInfo: PageInfo) => {
  pageInfo.value = _pageInfo;
  getList();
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
 * 当前编辑的状态
 */
const addOrEdit = ref<"add" | "edit" | "never">("never");

const addCallBack = () => {
  const { name } = searchForm.value;

  tableData.value.unshift({
    id: null,
    name,
    status: Status.On,
    address: ""
  });
};

/**
 * 保存回调
 */
const handleSave = async (data: ButtonsCallBackParams) => {
  const row = data.row as TableListType[number];
  const { success } =
    addOrEdit.value === "add"
      ? await apiAddTemp(row)
      : await apiUpdateTemp(row);
  if (!success) return;

  message(addOrEdit.value === "add" ? "已添加！" : "已更新", {
    type: "success"
  });

  addOrEdit.value === "add" ? handleReset() : getList();
};

/**
 * 取消回调
 */
const handleCancel = async (data: ButtonsCallBackParams) => {
  addOrEdit.value = "never";
  message("已退出编辑模式");
};

/**
 * 编辑回调
 */
const handleEdit = async (data: ButtonsCallBackParams) => {
  addOrEdit.value = "edit";
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

/** 表格操作栏配置 */
const { actionBarConfig, handleAdd, hasEditStatusRow } = useActionButton({
  tableData,
  onSave: handleSave,
  onCancel: handleCancel,
  onEdit: handleEdit,
  onDel: handleDel
});

getList();
</script>
