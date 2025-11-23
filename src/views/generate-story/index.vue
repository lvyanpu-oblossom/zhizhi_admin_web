<template>
  <div>
    <el-card>
      <PlusSearch
        ref="searchRef"
        v-model="searchForm"
        :columns="searchColumns"
        :show-number="7"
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
              <p>作品总数：</p>
              <p>{{ countData.total_count }}</p>
            </div>
            <div class="flex mr-8 shrink-0">
              <p>审核通过数：</p>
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
import { ref } from "vue";
import { cloneDeep } from "@pureadmin/utils";
import useActionButton from "./utils/actionButton";
import type { TableItemType, TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";

import {
  apiStoryChangeRecommendStatus,
  apiGetPandaPublishStories,
  apiRegenerateByFailed,
  apiRegenerateBySuccess,
  apiStoryShelveUpOrDown,
  apiUpdateStoryStatus
} from "@/api/story";
import { StoryStatus } from "@/enums/story";
import { addDialog, closeDialog } from "@/components/ReDialog";
import { message } from "@/utils/message";
import { ElMessage, ElMessageBox } from "element-plus";
import { RecommendStatus, ShelveStatus } from "@/enums/common";

defineOptions({
  name: "GenerateStory"
});

type CountData = Pick<
  Api.Story.Panda.GetPandaPublishStoriesRes,
  "total_count" | "approved_count" | "deprecated_count" | "pending_count"
>;

const countData = ref<CountData>({
  total_count: 0,
  approved_count: 0,
  deprecated_count: 0,
  pending_count: 0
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
  showCharacterDialog
} = useAdminTable();

/** 表格操作栏配置 */
const { actionBarConfig } = useActionButton();

/**
 * 获取表格数据
 */
const getList = async () => {
  loadingStatus.value = true;
  try {
    const { page, pageSize: limit } = pageInfo.value;
    const { statusList, ...rest } = searchForm.value;
    const params: Api.Story.Panda.GetPandaPublishStoriesParams = {
      ...rest,
      status: statusList?.join(","),
      list_type: 1,
      page,
      limit
    };
    const { success, data } = await apiGetPandaPublishStories(params);
    if (!success) return;
    tableData.value = cloneDeep(data.data);
    total.value = data.total;

    const {
      total_count = 0,
      approved_count = 0,
      deprecated_count = 0,
      pending_count = 0
    } = data;

    countData.value.approved_count = approved_count;
    countData.value.deprecated_count = deprecated_count;
    countData.value.pending_count = pending_count;
    countData.value.total_count = total_count;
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
    buttonRow: { code },
    row
  } = data;

  // 发布为数字人
  if (code === "publish")
    showCharacterDialog(row as TableItemType, true, getList);
  // 通过
  if (code === "approve")
    updateStoryStatus(row as TableItemType, StoryStatus.AuditSuccess);
  // 弃用
  if (code === "deprecate")
    updateStoryStatus(row as TableItemType, StoryStatus.Abandoned);
  // 生成成功重新生成
  if (code === "regenerate-by-success")
    regenerateBySuccess(row as TableItemType);
  // 生成失败重新生成
  if (code === "regenerate-by-failed") regenerateByFailed(row as TableItemType);
  // // 上架
  if (code === "shelveUp")
    shelveUpOrDown(row as TableItemType, ShelveStatus.Up);
  // 下架
  if (code === "shelveDown")
    shelveUpOrDown(row as TableItemType, ShelveStatus.Down);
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
  const { success } = await apiStoryShelveUpOrDown({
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
  const { success } = await apiStoryChangeRecommendStatus({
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
 * 更新小说状态
 * 通过12 & 废弃13
 */
const updateStoryStatus = async (row: TableItemType, status: StoryStatus) => {
  const { success } = await apiUpdateStoryStatus({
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
 * 生成成功时重新生成
 */
const regenerateBySuccess = async (row: TableItemType) => {
  const subtaskTypeOptions = [
    {
      label: "封面",
      value: "story_cover"
    },
    {
      label: "角色列表",
      value: "story_extraction"
    },
    {
      label: "角色形象",
      value: "character_background_pic"
    },
    {
      label: "前言",
      value: "story_foreword"
    },
    {
      label: "前言视频",
      value: "story_foreword_video"
    }
  ];
  const subtaskTypes = ref<string[]>([]);

  addDialog({
    title: "重新生成",
    width: "500px",
    sureBtnLoading: true,
    contentRenderer({ options, index }) {
      return (
        <el-checkbox-group
          class="mb-3"
          modelValue={subtaskTypes.value}
          onChange={val => (subtaskTypes.value = val)}
        >
          {subtaskTypeOptions.map(item => (
            <el-checkbox label={item.value}>{item.label}</el-checkbox>
          ))}
        </el-checkbox-group>
      );
    },
    beforeSure: async (done, { closeLoading }) => {
      try {
        if (subtaskTypes.value.length === 0) {
          message("请选择重新生成的字段", {
            type: "warning"
          });
          closeLoading();
          return;
        }

        const fn = async () => {
          const { success } = await apiRegenerateBySuccess({
            story_task_id: row.story_task_id,
            subtask_types: subtaskTypes.value
          });
          if (success) {
            done();
            getList();
          }
        };

        if (subtaskTypes.value.includes("story_extraction")) {
          ElMessageBox.confirm(
            "重新生成角色列表可能会导致与原角色信息不一致，是否确定生成？",
            "提示",
            {
              confirmButtonText: "确定",
              cancelButtonText: "取消",
              type: "warning"
            }
          )
            .then(async () => {
              fn();
            })
            .catch(() => {
              closeLoading();
            });
        } else {
          fn();
        }
      } finally {
        closeLoading();
      }
    }
    // footerButtons: [
    //   {
    //     label: "重新生成",
    //     type: "primary",
    //     btnClick: async ({ dialog: { options, index }, button }) => {
    //       closeDialog(options, index);
    //       // const { success } = await apiRegenerateBySuccess({
    //       //   id: row.id,
    //       //   subtask_types: subtaskTypes.value
    //       // });
    //       // if (success) getList();
    //     }
    //   }
    // ]
  });
};

/**
 * 生成失败时重新生成
 */
const regenerateByFailed = async (row: TableItemType) => {
  const { success } = await apiRegenerateByFailed({
    story_task_id: row.story_task_id
  });
  if (success) getList();
};

/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

getList();
</script>
