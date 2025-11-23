export type SearchFormType = Pick<
  Api.Story.Panda.GetPandaPublishStoriesParams,
  "id" | "book_type" | "source" | "name"
> & {
  statusList: string[];
};

export type TableListType = Api.Story.Panda.GetPandaPublishStoriesRes["data"];

export type TableItemType = TableListType[number];

export type CharacterItem = {
  /** 角色id */
  characterId: number | string;
  /** 故事id */
  storyId: number | string;
  /** 故事名称 */
  storyName: string;
  /** 角色名称 */
  characterName: string;
  /** 角色身份 */
  characterRole: string;
  /** 角色形象 */
  characterPortrait: string;
  /** 角色背景图 */
  characterBackgroundImage: string;
  /** 角色头像 */
  characterAvatar: string;
  /** 角色音频 */
  characterAudio: string;
  /** 角色背景故事 */
  characterBackgroundStory: string;
  /** 角色开场白 */
  characterOpening: string;
  /** 角色是否发布 */
  characterIsPublish: boolean;
  /** 角色信息 */
  characterInfo: Omit<
    Api.Story.Panda.GetPandaPublishStoriesRes["data"][0]["extra"]["story_extraction"]["character_settings"][0]["stages"][0],
    "backgrounds" | "greeting_content" | "is_publish" | "character_id"
  >;
};
