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
        <template #title>
          <div class="flex items-center w-full">
            <div class="flex mr-8 shrink-0">
              <p>审核通过总数：</p>
              <p>{{ countData.approved_count }}</p>
            </div>
            <div class="flex mr-8">
              <p>待审核数：</p>
              <p>{{ countData.pending_count }}</p>
            </div>
            <div class="flex mr-8">
              <p>废弃数：</p>
              <p>{{ countData.deprecated_count }}</p>
            </div>
          </div>
        </template>
      </PlusTable>
    </el-card>
  </div>
</template>

<script setup lang="tsx">
import {
  type ButtonsCallBackParams,
  type PlusTableInstance,
  type PageInfo,
  PlusSearch,
  PlusTable
} from "plus-pro-components";
import { computed, ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import useActionButton from "./utils/actionButton";
import type { TableItemType, TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";

import {
  apiDigitalChangeRecommendStatus,
  apiDigitalList,
  apiRegenerateDigital,
  apiDigitalShelveUpOrDown,
  apiUpdateDigitalStatus
} from "@/api/digital";
import { DigitalStatus } from "@/enums/digital";
import { addDialog } from "@/components/ReDialog";
import AuditDetail from "./components/AuditDetail/index.vue";
import { RecommendStatus, ShelveStatus } from "@/enums/common";

defineOptions({
  name: "GenerateCharacter"
});

type CountData = Pick<
  Api.Story.Panda.GetPandaPublishStoriesRes,
  "approved_count" | "deprecated_count" | "pending_count"
>;

const countData = ref<CountData>({
  approved_count: 0,
  deprecated_count: 0,
  pending_count: 0
});

const unAuditList = computed(() => {
  return (
    (tableData.value ?? []).filter(
      item => item.status === DigitalStatus.UnAudited
    ) ?? []
  );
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
    const { statusList, ...rest } = searchForm.value;
    const params: Api.Story.Digital.DigitalListParams = {
      ...rest,
      status: statusList?.join(","),
      page: page,
      limit: pageSize
    };
    const { success, data } = await apiDigitalList(params);
    if (!success) return;
    tableData.value = cloneDeep(data.data);
    total.value = data.total;

    const {
      approved_count = 0,
      deprecated_count = 0,
      pending_count = 0
    } = data;

    countData.value.deprecated_count = deprecated_count;
    countData.value.pending_count = pending_count;
    countData.value.approved_count = approved_count;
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
  const {
    buttonRow: { code }
  } = data;
  const row = data.row as TableListType[number];
  // 重新生成
  if (code === "regenerate") handleRegenerateDigital(row);
  // 废弃
  if (code === "invalid") handleUpdateDigitalStatus(row, DigitalStatus.Invalid);
  // 审核
  if (code === "audit") showAuditDialog(row);
  // 上架
  if (code === "shelveUp") shelveUpOrDown(row, ShelveStatus.Up);
  // 下架
  if (code === "shelveDown") shelveUpOrDown(row, ShelveStatus.Down);
  // 推荐
  if (code === "recommend")
    changeRecommendStatus(row as TableItemType, RecommendStatus.Yes);
  // 取消推荐
  if (code === "cancelRecommend")
    changeRecommendStatus(row as TableItemType, RecommendStatus.No);
};

/**
 * 上架下架
 */
const shelveUpOrDown = async (row: TableItemType, status: ShelveStatus) => {
  const { success } = await apiDigitalShelveUpOrDown({
    id: row.id,
    status
  });
  if (success) {
    message("操作成功", {
      type: "success"
    });
    getList();
  }
};

/**
 * 推荐取消推荐
 */
const changeRecommendStatus = async (
  row: TableItemType,
  status: RecommendStatus
) => {
  const { success } = await apiDigitalChangeRecommendStatus({
    id: row.id,
    status
  });
  if (success) {
    message("操作成功", {
      type: "success"
    });
    getList();
  }
};

/**
 * 重新生成
 */
const handleRegenerateDigital = async (row: TableItemType) => {
  const { success } = await apiRegenerateDigital({ id: row.id });
  if (!success) return;
  message("重新生成成功", {
    type: "success"
  });
  getList();
};

/**
 * 更新数字人状态
 */
const handleUpdateDigitalStatus = async (
  row: TableItemType,
  status: DigitalStatus,
  fn?: Function
) => {
  const { success } = await apiUpdateDigitalStatus({
    id: row.id,
    status
  });
  if (!success) return;
  message("操作成功", {
    type: "success"
  });
  getList();
  fn && fn();
};

/**
 * 数字人审核弹窗
 */
const showAuditDialog = (row: TableItemType) => {
  const { id } = row;
  const targetIndex = unAuditList.value.findIndex(item => item.id === id);
  addDialog({
    title: "数字人审核",
    width: "70%",
    contentRenderer({ options, index }) {
      return (
        <div class="h-[70vh]">
          <AuditDetail
            unAuditList={unAuditList.value}
            index={targetIndex}
            onInvalid={(data, fn) =>
              handleUpdateDigitalStatus(data, DigitalStatus.Invalid, fn)
            }
            onAuditPassed={(data, fn) =>
              handleUpdateDigitalStatus(data, DigitalStatus.AuditPassed, fn)
            }
          />
        </div>
      );
    },
    hideFooter: true
  });
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

getList();
</script>
