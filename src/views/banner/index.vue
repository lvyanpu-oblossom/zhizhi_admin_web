<template>
  <div>
    <el-card>
      <PlusSearch
        ref="searchRef"
        v-model="searchForm"
        :columns="searchColumns"
        :show-number="5"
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
        max-height="calc(100vh - 275px)"
        :table-data="tableData"
        :loading-status="loadingStatus"
        :pagination="{ total, modelValue: pageInfo, background: true }"
        :title-bar="titleBar"
        :action-bar="actionBarConfig"
        stripe
        @paginationChange="handlePaginationChange"
        @click-action="handleClickAction"
        @form-change="handleFormChange"
        @refresh="getList"
      >
        <template #toolbar>
          <el-button type="primary" @click="handleAdd()">
            创建banner
          </el-button>
          <!-- <el-button
            type="warning"
            plain
            @click="handleDel(getSelectionRows())"
          >
            删除
          </el-button> -->
        </template>
      </PlusTable>
    </el-card>

    <PlusDialogForm
      ref="editFormInstance"
      v-model:visible="editFormVisible"
      v-model="editForm"
      :form="editFormConfig"
      :dialog="{ width: '600' }"
      :title="addOrEdit === 'edit' ? '编辑' : '添加'"
      @confirm="submitForm"
    />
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
  PlusTable,
  PlusDialogForm
} from "plus-pro-components";
import { ref, watchEffect } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import useEditForm from "./utils/editForm";
import useActionButton from "./utils/actionButton";
import type { TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";
import { Status } from "@/enums/common";
import { apiDelTemp, apiChangeTempStatus } from "@/api/template";
import { apiAddBanner, apiGetBannerList, apiUpdateBanner } from "@/api/banner";
import { ActivityShelfStatusEnum } from "@/enums/activity";
import { utcToCst } from "@/utils/date";

defineOptions({
  name: "TempDialog"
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
    const { timeRange, ...rest } = searchForm.value;
    const params: Api.Banner.GetBannerListParams = {
      ...rest,
      from_time: timeRange?.[0] ? timeRange[0] : undefined,
      to_time: timeRange?.[1] ? timeRange[1] : undefined,
      page_no: page,
      page_size: pageSize
    };
    const { success, data } = await apiGetBannerList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.banners ?? []).map(item => ({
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
  buttonRow.code === "edit" && handleEdit(data);
  const row = data.row as TableListType[number];
  // 下架
  buttonRow.code === "off" &&
    handleChangeStatus(row, ActivityShelfStatusEnum.OFF);
  // 上架
  buttonRow.code === "on" &&
    handleChangeStatus(row, ActivityShelfStatusEnum.ON);
};

/**
 * 编辑回调
 */
const handleEdit = (data: ButtonsCallBackParams) => {
  addOrEdit.value = "edit";
  const { row } = data;
  const {
    id,
    name,
    status,
    cover_url,
    link_url,
    type,
    sort,
    from_time,
    activity_id,
    to_time
  } = row as TableListType[number];

  editForm.value = {
    id,
    name,
    status,
    cover: cover_url,
    link_url,
    type,
    sort,
    from_time,
    to_time,
    activity_id,
    timeRange: [from_time, to_time]
  };

  editFormVisible.value = true;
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
const { editForm, editFormConfig, defaultEditForm } = useEditForm();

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
      ? await apiAddBanner(formData)
      : await apiUpdateBanner(formData);
  if (!success) return;

  message(addOrEdit.value === "add" ? "已添加！" : "已更新", {
    type: "success"
  });

  editFormVisible.value = false;
  addOrEdit.value === "add" ? handleReset() : getList();
};

/**
 * 更新banner状态
 */
const handleChangeStatus = async (
  row: TableListType[number],
  status: ActivityShelfStatusEnum
) => {
  const { ...rest } = row;
  const { success } = await apiUpdateBanner({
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

<style lang="scss">
.banner-uploader .el-upload {
  position: relative;
  width: 354px;
  height: 152px;
  overflow: hidden;
  cursor: pointer;
  object-fit: contain;
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  transition: var(--el-transition-duration-fast);
}

.banner-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.banner-uploader-icon {
  width: 354px;
  height: 152px;
  font-size: 28px;
  color: #8c939d;
  text-align: center;
}
</style>
