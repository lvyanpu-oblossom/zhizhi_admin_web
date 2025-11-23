import { http } from "@/utils/http";

/**
 * 熊猫作品审核列表
 */
export const apiGetPandaPublishStories = (
  params: Api.Story.Panda.GetPandaPublishStoriesParams
) => {
  return http.request<
    Api.BaseResponse<Api.Story.Panda.GetPandaPublishStoriesRes>
  >("get", "/api/stories/publish", { params });
};

/**
 * 熊猫作品审核
 */
export const apiReviewPandaPublishStory = (
  data: Api.Story.Panda.ReviewPandaPublishStoryParams
) => {
  const { origin_book_id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    "post",
    `/api/stories/publish/${origin_book_id}/review`,
    {
      data: rest
    }
  );
};

/**
 * 更新小说状态
 */
export const apiUpdateStoryStatus = (
  data: Api.Story.Panda.UpdateStoryStatusParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(`patch`, `/api/stories/${id}`, {
    data: rest
  });
};

/**
 * 生成成功时重新生成
 */
export const apiRegenerateBySuccess = (
  data: Api.Story.Panda.RegenrateBySuccessParams
) => {
  const { story_task_id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/stories/reopen/${story_task_id}`,
    { data: rest }
  );
};

/**
 * 生成失败时重新生成
 */
export const apiRegenerateByFailed = (
  data: Api.Story.Panda.RegenrateByFailedParams
) => {
  const { story_task_id } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/stories/retry/${story_task_id}`
  );
};

/**
 * 查看原文
 */
export const apiGetStoryContent = (
  data: Api.Story.Panda.GetStoryContentParams
) => {
  const { id } = data;
  return http.request<Api.BaseResponse<Api.Story.Panda.GetStoryContentRes>>(
    `get`,
    `/api/stories/${id}`
  );
};

/**
 * 上架下架
 */
export const apiStoryShelveUpOrDown = (
  data: Api.Story.Panda.StoryShelveUpOrDownParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/stories/shelve/${id}`,
    {
      data: rest
    }
  );
};

/**
 * 推荐取消推荐
 */
export const apiStoryChangeRecommendStatus = (
  data: Api.Story.Panda.StoryChangeRecommendStatusParams
) => {
  const { id, ...rest } = data;
  return http.request<Api.BaseResponse<any>>(
    `patch`,
    `/api/stories/recommend/${id}`,
    {
      data: rest
    }
  );
};
