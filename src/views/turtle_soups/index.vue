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
          <el-button type="primary" @click="handleAdd()"> 创建 </el-button>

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

    <PlusDialogForm
      ref="editFormInstance"
      v-model:visible="editFormVisible"
      v-model="editForm"
      :form="editFormConfig"
      :row-props="{ gutter: 24 }"
      :col-props="{ span: 12 }"
      :dialog="{ width: '1200' }"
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

import {
  apiAddTurtleSoups,
  apiUpdateTurtleSoups,
  apiDeleteTurtleSoupss,
  apiGetTurtleSoupsList,
  apiUpdateTurtleSoupsShelveStatus,
  apiUpdateTurtleSoupsRecommendStatus,
  apiUpdateTurtleSoupsSynchronizeStatus
} from "@/api/turtle_soups";

import { set } from "lodash-es";

defineOptions({
  name: "TurtleSoupsList"
});

/**
 * 海龟汤搜索表单配置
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

    const params: Api.TurtleSoups.GetTurtleSoupsListReq = {
      ...searchForm.value,
      page_no: page,
      page_size: pageSize
    };
    const { success, data } = await apiGetTurtleSoupsList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.list ?? []);
    total.value = data.total;
  } finally {
    loadingStatus.value = false;
  }
};

/**
 * 表格内表单change
 */
const handleFormChange = async (data: FormChangeCallBackParams) => {
  const { index, prop, value } = data;
  set(tableData.value[index], prop, value);

  const { row } = data;
  let {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name,
    created_at,
    updated_at,
    deleted_at,
    is_deleted
  } = row as TableListType[number];

  const formData = {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name
  };
  const { success } = await apiUpdateTurtleSoups(formData);
  if (!success) return;

  message("内容更新成功！", {
    type: "success"
  });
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
const handleClickAction = data => {
  const { buttonRow } = data;
  buttonRow.code === "edit" && handleEdit(data);
  const row = data.row;
  buttonRow.code === "delete" && handleDel([row]);

  buttonRow.code === "partialupdate" && handlePartialUpdate(data);

  buttonRow.code === "shelve_statusOn" && handleChangeShelveStatus(row, 1);
  buttonRow.code === "shelve_statusOff" && handleChangeShelveStatus(row, 0);

  buttonRow.code === "recommend_statusOn" &&
    handleChangeRecommendStatus(row, 1);
  buttonRow.code === "recommend_statusOff" &&
    handleChangeRecommendStatus(row, 0);

  buttonRow.code === "synchronize_statusOn" &&
    handleChangeSynchronizeStatus(row, 1);
  buttonRow.code === "synchronize_statusOff" &&
    handleChangeSynchronizeStatus(row, 0);
};

/**
 * 编辑回调
 */
const handleEdit = (data: ButtonsCallBackParams) => {
  addOrEdit.value = "edit";
  const { row } = data;
  const {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name
  } = row as TableListType[number];

  editForm.value = {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name
  };

  // 将bgm_id从字符串转换为数字数组
  if (bgm_id && typeof bgm_id === "string") {
    editForm.value.bgm_id = bgm_id
      .split(",")
      .map(item => {
        const num = parseInt(item.trim(), 10);
        return isNaN(num) ? null : num;
      })
      .filter(item => item !== null);
  } else if (!bgm_id) {
    editForm.value.bgm_id = [];
  }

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

  const params: Api.TurtleSoups.DeleteTurtleSoupssReq = {
    ids: ids
  };

  const { success, data } = await apiDeleteTurtleSoupss(params);

  if (!success) return;
  message("已删除！", { type: "success" });
  getList();
};

const handleChangeShelveStatus = async (
  row: TableListType[number],
  status: number
) => {
  const { success } = await apiUpdateTurtleSoupsShelveStatus(row.id, status);
  if (!success) return;
  message("已更新", {
    type: "success"
  });
  getList();
};

const handleChangeRecommendStatus = async (
  row: TableListType[number],
  status: number
) => {
  const { success } = await apiUpdateTurtleSoupsRecommendStatus(row.id, status);
  if (!success) return;
  message("已更新", {
    type: "success"
  });
  getList();
};

const handleChangeSynchronizeStatus = async (
  row: TableListType[number],
  status: number
) => {
  const { success } = await apiUpdateTurtleSoupsSynchronizeStatus(
    row.id,
    status
  );
  if (!success) return;
  message("已更新", {
    type: "success"
  });
  getList();
};

/**
 * 局部更新
 */
const handlePartialUpdate = async (data: ButtonsCallBackParams) => {
  const { row } = data;
  let {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name,
    created_at,
    updated_at,
    deleted_at,
    is_deleted
  } = row as TableListType[number];

  // 修改局部更新的变量值

  const formData = {
    id,
    work_id,
    cover,
    video_path,
    name,
    answer,
    question,
    description,
    round,
    status,
    agent_id,
    agent_name,
    persona_id,
    persona_name,
    bgm_id,
    bgm_name,
    created_at,
    updated_at,
    deleted_at,
    is_deleted
  };
  const { success } = await apiUpdateTurtleSoups(formData);
  if (!success) return;

  message("局部更新成功！", {
    type: "success"
  });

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
  const formData = {
    ...editForm.value
  };

  formData.bgm_id = Array.isArray(formData.bgm_id)
    ? formData.bgm_id.join(",")
    : formData.bgm_id;

  const { success } =
    addOrEdit.value === "add"
      ? await apiAddTurtleSoups(formData)
      : await apiUpdateTurtleSoups(formData);
  if (!success) return;

  message(addOrEdit.value === "add" ? "已添加！" : "已更新", {
    type: "success"
  });

  editFormVisible.value = false;
  addOrEdit.value === "add" ? handleReset() : getList();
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
