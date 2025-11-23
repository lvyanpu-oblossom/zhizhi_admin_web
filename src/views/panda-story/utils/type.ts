export type SearchFormType = Pick<
  Api.Story.Panda.GetPandaPublishStoriesParams,
  "id" | "publish_change_type" | "book_type" | "name" | "had_published"
> & {
  statusList: string[];
  tagsList: string[];
};

export type TableListType = Api.Story.Panda.GetPandaPublishStoriesRes["data"];

export type ReviewFormType = Api.Story.Panda.ReviewPandaPublishStoryParams &
  Pick<Api.Story.Panda.Story, "author_id" | "created_at" | "id">;
