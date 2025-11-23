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
        max-height="calc(100vh - 375px)"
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
import type { TableItemType, TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";
import { RecommendStatus } from "@/enums/common";
import {
  apiAgentAuditVideo,
  apiAgentChangeRecommendStatus,
  apiAgentDeprecate,
  apiAgentGenerateTransformVideo,
  apiAgentGenerateVideo,
  apiAgentGenerateWaitVideo,
  apiAgentList,
  apiAgentPublishTransformVideo,
  apiAgentPublishWaitVideo,
  apiPublishDigitalPerson,
  apiReGenerateTransformVideoByFailed,
  apiReGenerateVideoByFailed,
  apiReGenerateVideoBySuccess,
  apiReGenerateWaitVideoByFailed,
  apiUnPublishVideo
} from "@/api/agent";
import { AgentAuditEnum, AgentPublishWaitVideoEnum } from "@/enums/agent";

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
  handleShowInfo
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
    const params: Api.Agent.AgentListParams = {
      ...searchForm.value,
      page: page,
      limit: pageSize
    };
    const { success, data } = await apiAgentList(params);
    if (!success) return;
    tableData.value = cloneDeep(
      (data.data ?? []).map(item => ({
        ...item,
        extra: {
          ...item.extra,
          bgm: !Array.isArray(item.extra?.bgm)
            ? [item.extra?.bgm]
            : item.extra?.bgm
        }
      }))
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
  const row = data.row as TableItemType;
  // 审核角色
  buttonRow.code === "audit" &&
    handleShowInfo({
      action: "audit",
      row: row,
      successFn: () => {
        getList();
      }
    });
  // 生成角色视频
  buttonRow.code === "generateVideo" && generateVideo(row);
  // 生成等待视频
  buttonRow.code === "generateWaitVideo" && generateWaitVideo(row);
  // 生成变换视频
  buttonRow.code === "generateTransformVideo" && generateTransformVideo(row);
  // 上线发布角色视频
  buttonRow.code === "publishVideo" && auditVideo(row, AgentAuditEnum.Pass);
  // 上线等待视频
  buttonRow.code === "publishWaitVideo" &&
    publishOrUnPublishWaitVideo(row, AgentPublishWaitVideoEnum.Publish);
  // 上线变换视频
  buttonRow.code === "publishTransformVideo" &&
    publishOrUnPublishTransformVideo(row, AgentPublishWaitVideoEnum.Publish);
  // 下线等待视频
  buttonRow.code === "unPublishWaitVideo" &&
    publishOrUnPublishWaitVideo(row, AgentPublishWaitVideoEnum.UnPublish);
  // 下线变换视频
  buttonRow.code === "unPublishTransformVideo" &&
    publishOrUnPublishTransformVideo(row, AgentPublishWaitVideoEnum.UnPublish);
  // 下线角色视频
  buttonRow.code === "deprecateVideo" && unPublishVideo(row);
  // 将角色下线
  buttonRow.code === "deprecate" && deprecateAgent(row);
  // 成功状态下重新生成数字人视频
  buttonRow.code === "reGenerateVideoBySuccess" &&
    reGenerateVideoBySuccess(row, ["agent_video"]);
  // 成功状态下重新生成等待视频
  buttonRow.code === "reGenerateWaitVideoBySuccess" &&
    reGenerateVideoBySuccess(row, ["agent_waiting_video"]);
  // 成功状态下重新生成变换视频
  buttonRow.code === "reGenerateTransformVideoBySuccess" &&
    reGenerateVideoBySuccess(row, ["agent_transform_video"]);

  // 失败状态下重新生成数字人视频
  buttonRow.code === "reGenerateVideoByFailed" && reGenerateVideoByFailed(row);
  // 失败状态下重新生成等待视频
  buttonRow.code === "reGenerateWaitVideoByFailed" &&
    reGenerateWaitVideoByFailed(row);
  // 失败状态下重新生成变换视频
  buttonRow.code === "reGenerateTransformVideoByFailed" &&
    reGenerateTransformVideoByFailed(row);
  // 发布为数字人
  buttonRow.code === "publishDigitalPerson" && publishDigitalPerson(row);
  // 智能体推荐取消推荐
  buttonRow.code === "cancelRecommend" &&
    changeRecommendStatus(row, RecommendStatus.No);
  // 智能体推荐
  buttonRow.code === "recommend" &&
    changeRecommendStatus(row, RecommendStatus.Yes);
};

/**
 * 推荐取消推荐
 */
const changeRecommendStatus = async (
  row: TableItemType,
  status: RecommendStatus
) => {
  const { success } = await apiAgentChangeRecommendStatus({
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
 * 生成角色视频
 */
const generateVideo = async (row: TableItemType) => {
  const { success } = await apiAgentGenerateVideo({
    id: row.id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 生成等待视频
 */
const generateWaitVideo = async (row: TableItemType) => {
  const { success } = await apiAgentGenerateWaitVideo({
    id: row.id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 生成变换视频
 */
const generateTransformVideo = async (row: TableItemType) => {
  const { success } = await apiAgentGenerateTransformVideo({
    id: row.id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 审核角色视频
 */
const auditVideo = async (row: TableItemType, status: AgentAuditEnum) => {
  const { success } = await apiAgentAuditVideo({
    id: row.id,
    status: status
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 下线角色视频
 */
const unPublishVideo = async (row: TableItemType) => {
  const { success } = await apiUnPublishVideo({
    id: row.id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 上线、下线等待视频
 */
const publishOrUnPublishWaitVideo = async (
  row: TableItemType,
  status: AgentPublishWaitVideoEnum
) => {
  const { success } = await apiAgentPublishWaitVideo({
    id: row.id,
    status
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 上线、下线变换视频
 */
const publishOrUnPublishTransformVideo = async (
  row: TableItemType,
  status: AgentPublishWaitVideoEnum
) => {
  const { success } = await apiAgentPublishTransformVideo({
    id: row.id,
    status
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 将角色下线
 */
const deprecateAgent = async (row: TableItemType) => {
  const { success } = await apiAgentDeprecate({
    work_id: row.work_id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 成功状态下重新生成数字人视频
 */
const reGenerateVideoBySuccess = async (
  row: TableItemType,
  subtask_types?: Api.Agent.AgentReGenerateVideoBySuccessParams["subtask_types"]
) => {
  const { success } = await apiReGenerateVideoBySuccess({
    task_id: row.task_id,
    subtask_types
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 失败状态下重新生成数字人视频
 */
const reGenerateVideoByFailed = async (row: TableItemType) => {
  const { success } = await apiReGenerateVideoByFailed({
    task_id: row.task_id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 失败状态下重新生成等待视频
 */
const reGenerateWaitVideoByFailed = async (row: TableItemType) => {
  const { success } = await apiReGenerateWaitVideoByFailed({
    task_id: row.task_id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 失败状态下重新生成变换视频
 */
const reGenerateTransformVideoByFailed = async (row: TableItemType) => {
  const { success } = await apiReGenerateTransformVideoByFailed({
    task_id: row.task_id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
  getList();
};

/**
 * 发布为数字人
 */
const publishDigitalPerson = async (row: TableItemType) => {
  const { success } = await apiPublishDigitalPerson({
    id: row.id
  });
  if (!success) return;
  message("操作成功！", { type: "success" });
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
