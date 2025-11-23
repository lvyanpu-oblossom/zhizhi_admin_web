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
        :border="true"
        has-index-column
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
              <p>审核拒绝数：</p>
              <p>{{ countData.rejected_count }}</p>
            </div>
          </div>
        </template>
      </PlusTable>
    </el-card>

    <PlusDialogForm
      ref="reviewFormInstance"
      v-model:visible="reviewFormVisible"
      v-model="reviewForm"
      :form="reviewFormConfig"
      :dialog="{ width: '600' }"
      title="作品审核"
      @confirm="submitForm"
    />
  </div>
</template>

<script setup lang="ts">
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
import useReviewForm from "./utils/reviewForm";
import useActionButton from "./utils/actionButton";
import type { TableListType } from "./utils/type";
import useAdminTable from "./utils/table";
import useSearch from "./utils/search";
import { message } from "@/utils/message";
import {
  apiGetPandaPublishStories,
  apiReviewPandaPublishStory
} from "@/api/story";

defineOptions({
  name: "PandaStory"
});

type CountData = Pick<
  Api.Story.Panda.GetPandaPublishStoriesRes,
  "total_count" | "approved_count" | "rejected_count" | "pending_count"
>;

const countData = ref<CountData>({
  total_count: 0,
  approved_count: 0,
  rejected_count: 0,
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
    const { page, pageSize: limit } = pageInfo.value;
    const { statusList, tagsList, ...rest } = searchForm.value;
    const params: Api.Story.Panda.GetPandaPublishStoriesParams = {
      ...rest,
      status: statusList?.join(","),
      tags: tagsList?.join(","),
      author_id: rest.id,
      list_type: 0,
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
      rejected_count = 0,
      pending_count = 0
    } = data;

    countData.value.approved_count = approved_count;
    countData.value.rejected_count = rejected_count;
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
  const { buttonRow } = data;
  buttonRow.code === "review" && handleReview(data);
  buttonRow.code === "reAutoReview" && handleReAutoReview(data);
};

/**
 * 审核回调
 */
const handleReview = (data: ButtonsCallBackParams) => {
  const { row } = data;
  const { id, book_type, tags, author_id, created_at, origin_book_id } =
    row as TableListType[number];

  reviewForm.value = {
    id,
    book_type,
    comments: "",
    status: null,
    tags,
    author_id,
    created_at,
    origin_book_id
  };

  reviewFormVisible.value = true;
};

/**
 * 重新机审回调
 */
const handleReAutoReview = (data: ButtonsCallBackParams) => {
  message("待开发");
};
/**
 * 获取已选择的行
 */
const getSelectionRows = (): TableListType => {
  return plusTableInstance.value?.tableInstance?.getSelectionRows() ?? [];
};

/**
 * 审核弹窗展示状态
 */
const reviewFormVisible = ref(false);

/**
 * 审核表单实例
 */
const reviewFormInstance = ref<PlusDialogFormInstance | null>(null);

/**
 * 审核表单配置
 */
const { reviewForm, reviewFormConfig, defaultReviewForm } = useReviewForm();

/**
 * 提交表单
 */
const submitForm = async () => {
  const {
    id,
    book_type,
    comments,
    status,
    tags: originTags,
    origin_book_id
  } = reviewForm.value;
  // const tags = [
  //   ...new Set(Array.isArray(originTags) ? originTags.flat() : [originTags])
  // ];
  const { success } = await apiReviewPandaPublishStory({
    origin_book_id,
    book_type,
    comments,
    status,
    tags: originTags
  });
  if (!success) return;

  message("操作成功", {
    type: "success"
  });

  reviewFormVisible.value = false;
  getList();
};

/**
 * 弹窗关闭
 */
const handleReviewFormClose = () => {
  reviewForm.value = cloneDeep(defaultReviewForm);
  setTimeout(() => {
    reviewFormInstance.value?.formInstance?.clearValidate();
  }, 300);
};

watchEffect(() => {
  if (reviewFormVisible.value === false) {
    handleReviewFormClose();
  }
});

getList();
</script>
