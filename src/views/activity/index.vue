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
        max-height="calc(100vh - 275px)"
        :columns="tableConfig"
        :table-data="tableData"
        :loading-status="loadingStatus"
        :pagination="{ total, modelValue: pageInfo, background: true }"
        :title-bar="titleBar"
        :action-bar="actionBarConfig"
        stripe
        @paginationChange="handlePaginationChange"
        @click-action="handleClickAction"
        @refresh="getList"
      >
        <template #toolbar>
          <el-button type="primary" @click="handleAdd()"> 创建活动 </el-button>
        </template>
      </PlusTable>
    </el-card>

    <PlusDialogForm
      ref="editFormInstance"
      v-model:visible="editFormVisible"
      v-model="editForm"
      :form="editFormConfig"
      :dialog="{ width: '700', confirmText: '发布' }"
      :title="addOrEdit === 'edit' ? '编辑' : '添加'"
      @confirm="submitForm"
    />
  </div>
</template>

<script setup lang="tsx">
import {
  type ButtonsCallBackParams,
  type PlusDialogFormInstance,
  type PlusTableInstance,
  type PageInfo,
  PlusSearch,
  PlusTable,
  PlusDialogForm
} from "plus-pro-components";
import { ref, watchEffect } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import useEditForm from "./utils/editForm";
import useActionButton from "./utils/actionButton";
import type { TableItemType, TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";

import {
  apiAddActivity,
  apiGetActivityList,
  apiUpdateActivity
} from "@/api/activity";
import { addDrawer } from "@/components/ReDrawer";
import ActivityContentList from "./components/ContentList/index.vue";
import { ActivityShelfStatusEnum } from "@/enums/activity";
import { PropsContentStatus } from "./components/ContentList/utils/type";
import { utcToCst } from "@/utils/date";

defineOptions({
  name: "Activity"
});

const showActivityContentList = (
  row: TableItemType,
  contentType: PropsContentStatus
) => {
  addDrawer({
    title: "活动内容列表",
    size: "50%",
    contentRenderer() {
      return <ActivityContentList activeInfo={row} contentType={contentType} />;
    },
    hideFooter: true
  });
};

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
  useAdminTable({ showActivityContentList });

/** 表格操作栏配置 */
const { actionBarConfig } = useActionButton();

/**
 * 获取表格数据
 */
const getList = async () => {
  loadingStatus.value = true;
  try {
    const { page, pageSize } = pageInfo.value;
    const { time, ...rest } = searchForm.value;
    const params: Api.Activity.GetActivityListParams = {
      ...rest,
      from_time: time?.[0] ? time[0] : undefined,
      to_time: time?.[1] ? time[1] : undefined,
      page_no: page,
      page_size: pageSize
    };
    const { success, data } = await apiGetActivityList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.activities ?? []).map(item => ({
      ...item,
      from_time: utcToCst(item.from_time),
      to_time: utcToCst(item.to_time)
    }));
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
  buttonRow.code === "edit" && handleEdit(data);
  const row = data.row as TableItemType;
  // 上架
  buttonRow.code === "on" &&
    handleChangeStatus(row, ActivityShelfStatusEnum.ON);
  // 下架
  buttonRow.code === "off" &&
    handleChangeStatus(row, ActivityShelfStatusEnum.OFF);
};

/**
 * 编辑回调
 */
const handleEdit = (data: ButtonsCallBackParams) => {
  addOrEdit.value = "edit";
  const { row } = data;
  const { id, name, description, from_time, to_time, sort, status } =
    row as TableItemType;

  editForm.value = {
    id,
    name,
    description,
    timeRange: [from_time, to_time],
    from_time,
    to_time,
    sort,
    status
  };

  editFormVisible.value = true;
};

/**
 * 新增回调
 */
const handleAdd = () => {
  addOrEdit.value = "add";
  editFormVisible.value = true;
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

/**
 * 当前编辑的状态
 */
const addOrEdit = ref<"add" | "edit" | "never">("never");

/**
 * 编辑弹窗展示状态
 */
const editFormVisible = ref(false);

/**
 * 编辑表单实例
 */
const editFormInstance = ref<PlusDialogFormInstance | null>(null);

/**
 * 编辑表单配置
 */
const { editForm, editFormConfig, defaultEditForm } = useEditForm({
  showActivityContentList
});

/**
 * 提交表单
 */
const submitForm = async () => {
  const { timeRange, ...rest } = editForm.value;
  const formData = {
    ...rest,
    from_time: timeRange?.[0] ?? "",
    to_time: timeRange?.[1] ?? ""
  };
  const { success } =
    addOrEdit.value === "add"
      ? await apiAddActivity(formData)
      : await apiUpdateActivity(formData);
  if (!success) return;

  message(addOrEdit.value === "add" ? "已添加！" : "已更新", {
    type: "success"
  });

  editFormVisible.value = false;
  addOrEdit.value === "add" ? handleReset() : getList();
};

/**
 * 更新活动状态
 */
const handleChangeStatus = async (
  row: TableItemType,
  status: ActivityShelfStatusEnum
) => {
  const { ...rest } = row;
  const { success } = await apiUpdateActivity({
    ...rest,
    status
  });
  if (!success) return;
  message("已更新", {
    type: "success"
  });
  getList();
};

/**
 * 弹窗关闭
 */
const handleEditFormClose = () => {
  addOrEdit.value = "never";
  editForm.value = cloneDeep(defaultEditForm);
  setTimeout(() => {
    editFormInstance.value?.formInstance?.clearValidate();
  }, 300);
};

watchEffect(() => {
  if (editFormVisible.value === false) {
    handleEditFormClose();
  }
});

getList();
</script>
