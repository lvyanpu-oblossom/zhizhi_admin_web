import { addDialog } from "@/components/ReDialog";
import { addDrawer, closeDrawer } from "@/components/ReDrawer";
import GenerateCharacter from "@/views/generate-story/components/Character/index.vue";
import {
  generateSourceOptions,
  StoryStatus,
  storyStatusOptions
} from "@/enums/story";
import dayjs from "dayjs";
import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ElImage } from "element-plus";
import ReCollapseText from "@/components/ReCollapseText/index.vue";
import type { CharacterItem, TableItemType } from "./type";

/**
 * 查看视频
 */
const showVideoDialog = (videoUrl: string) => {
  const fullUrl = import.meta.env.VITE_OSS_DOMAIN + videoUrl;
  addDialog({
    title: "查看视频",
    width: "900px",
    contentRenderer() {
      return (
        <div class="mb-2 w-full h-[500px]">
          <video
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            autoPlay
            src={fullUrl}
            controls
          />
        </div>
      );
    },
    hideFooter: true
  });
};

/**
 * 角色列表弹窗
 */
const showCharacterDialog = (
  row: TableItemType,
  hasTool: boolean,
  fn?: Function
) => {
  const getList = (): CharacterItem[] => {
    // 角色列表
    const characterSettings =
      row?.extra?.story_extraction?.character_settings ?? [];
    // 形象map
    const characterAvatars = row?.extra?.character_avatars?.characters ?? {};
    // 音频map
    const characterAudios = row?.extra?.character_timbre?.timbres ?? {};

    const characterList: CharacterItem[] = characterSettings.map(item => {
      const { name, role, stages } = item;
      const {
        backgrounds,
        greeting_content,
        is_publish,
        character_id,
        ...rest
      } = stages[0];
      const {
        portrait = "",
        background: backgroundImage = "",
        avatar = ""
      } = characterAvatars?.[name] || {};
      return {
        characterId: character_id,
        storyId: Number(row.id),
        storyName: row.name,
        characterName: name,
        characterRole: role,
        characterPortrait: portrait,
        characterBackgroundImage: backgroundImage,
        characterAvatar: avatar,
        characterAudio: characterAudios?.[name]?.matched_voice?.user,
        characterBackgroundStory: backgrounds,
        characterOpening: greeting_content,
        characterIsPublish: is_publish,
        characterInfo: rest
      };
    });

    return characterList;
  };
  addDrawer({
    title: hasTool ? "发布为数字人" : "角色列表",
    size: "70%",
    hideFooter: true,
    contentRenderer({ options, index }) {
      const handlePublishSuccess = (row: CharacterItem) => {
        console.log(row, "====");
        closeDrawer(options, index);
        fn && fn();
      };
      return (
        <GenerateCharacter
          tableData={getList()}
          hasTool={hasTool}
          onPublish-success={handlePublishSuccess}
        />
      );
    }
  });
};

const useAdminTable = () => {
  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } = useTable({
    page: 1,
    pageSize: 10
  });

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "id",
      label: "内容ID",
      minWidth: 80
    },
    {
      prop: "name",
      label: "作品名",
      tableColumnProps: {
        showOverflowTooltip: true
      },
      minWidth: 150
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 150,
      render(value) {
        const target = storyStatusOptions.find(item => item.value === value);
        return <el-tag type={target.type}>{target?.label}</el-tag>;
      }
    },
    {
      prop: "source",
      label: "数据来源",
      minWidth: 100,
      render(value) {
        const target = generateSourceOptions.find(item => item.value === value);
        return <el-tag type={target.type}>{target?.label}</el-tag>;
      }
    },
    {
      prop: "book_type",
      label: "小说类型",
      minWidth: 120,
      render: value => {
        return (
          <el-tag type="primary">
            {value === "short" ? "短篇" : "二次创作"}
          </el-tag>
        );
      }
    },
    {
      prop: "cover",
      label: "封面",
      minWidth: 120,
      valueType: "img",
      render(value, { row }) {
        const rowData = row as TableItemType;
        const url = value || rowData?.extra?.story_cover?.portrait || "";
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + url;
        return url ? (
          <ElImage
            style={{ width: "80px" }}
            src={fullUrl}
            fit="contain"
            preview-src-list={[fullUrl]}
            previewTeleported={true}
          />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "characters",
      label: "角色列表",
      minWidth: 100,
      render(value, { row }) {
        const rowData = row as TableItemType;
        return (rowData as TableItemType)?.extra?.story_extraction
          ?.character_settings?.length ? (
          <el-link
            type="primary"
            onClick={() => showCharacterDialog(rowData, false)}
          >
            角色列表
          </el-link>
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.story_foreword.foreword.cn",
      label: "前言",
      minWidth: 400,
      render(value) {
        return value ? (
          <ReCollapseText content={value} maxLines={3} lineHeight={24} />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "extra.story_foreword_video.video",
      label: "前言视频",
      minWidth: 100,
      render(value, { row }) {
        const rowData = row as TableItemType;
        return value &&
          ![(StoryStatus.Generating, StoryStatus.GenerateFailed)].includes(
            rowData.status
          ) ? (
          <el-link type="primary" onClick={() => showVideoDialog(value)}>
            查看视频
          </el-link>
        ) : (
          "--"
        );
      }
    },

    {
      prop: "name",
      label: "审核人",
      minWidth: 100,
      // render: (value, { row }) => {
      //   return row?.status > 5 ? value : "--";
      // }
      render: () => {
        return "--";
      }
    },
    {
      prop: "updated_at",
      label: "审核时间",
      minWidth: 200,
      render: (value, { row }) => {
        return [StoryStatus.Abandoned, StoryStatus.AuditSuccess].includes(
          row.status
        )
          ? dayjs(value * 1000).format("YYYY-MM-DD HH:mm:ss")
          : "--";
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "作品列表",
    columnSetting: { dragSort: true },
    refresh: true
  };

  return {
    tableConfig,
    titleBar,
    tableData,
    pageInfo,
    total,
    loadingStatus,
    showCharacterDialog
  };
};

export default useAdminTable;
