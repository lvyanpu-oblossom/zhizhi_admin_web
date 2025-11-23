import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import ReCollapseText from "@/components/ReCollapseText/index.vue";
import type { CharacterItem } from "@/views/generate-story/utils/type";
import { ElImage } from "element-plus";

const useAdminTable = hasTool => {
  /** 是否切换中 */
  const switching = ref(false);

  /** 原始table配置 */
  const { tableData } = useTable();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "characterName",
      label: "姓名",
      minWidth: 100
    },
    {
      prop: "characterIsPublish",
      label: "状态",
      minWidth: 100,
      render(value) {
        return (
          <el-tag type={value ? "success" : "info"}>
            {value ? "已发布" : "未发布"}
          </el-tag>
        );
      },
      hideInTable: !hasTool
    },
    {
      prop: "characterAvatar",
      label: "头像",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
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
      prop: "characterPortrait",
      label: "形象",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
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
      prop: "characterBackgroundImage",
      label: "背景图",
      minWidth: 120,
      render(value) {
        const fullUrl = import.meta.env.VITE_OSS_DOMAIN + value;
        return value ? (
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
      prop: "characterAudio",
      label: "音频",
      minWidth: 300,
      render(value) {
        const fullUrl =
          import.meta.env.VITE_OSS_DOMAIN +
          "/character_timbres/" +
          value +
          ".mp3";
        return value ? (
          <audio style={{ width: "100%" }} src={fullUrl} controls />
        ) : (
          "--"
        );
      }
    },
    {
      prop: "characterBackgroundStory",
      label: "背景故事",
      minWidth: 300,
      render(value) {
        return <ReCollapseText maxLines={3} content={value} />;
      }
    },
    {
      prop: "characterOpening",
      label: "开场白",
      minWidth: 200,
      render(value) {
        return <ReCollapseText maxLines={3} content={value} />;
      }
    },
    {
      prop: "characterInfo",
      label: "角色信息",
      minWidth: 300,
      render(value) {
        const info = value as CharacterItem["characterInfo"];
        const el = `<div>
            <p>
              <span>标签：</span>
              <span>${info?.personality_tags}</span>
            </p>
            <p>
              <span>性别：</span>
              <span>${info?.gender}</span>
            </p>
            <p>
              <span>年龄：</span>
              <span>${info?.age}</span>
            </p>
            <p>
              <span>种族：</span>
              <span>${info?.species}</span>
            </p>
            <p>
              <span>音色：</span>
              <span>${info?.vocal_timbre}</span>
            </p>
            <p>
              <span>外貌：</span>
              <span>${info?.appearances}</span>
            </p>
            <p>
              <span>穿着打扮：</span>
              <span>${info?.attire}</span>
            </p>
            <p>
              <span>语言风格：</span>
              <span>${info?.language_style}</span>
            </p>
            <p>
              <span>职业/身份：</span>
              <span>${info?.occupation_identity}</span>
            </p>
            <p>
              <span>人物阶段概括：</span>
              <span>${info?.section}</span>
            </p>
          </div>`;

        return <ReCollapseText maxLines={3} content={el} />;
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "角色列表",
    columnSetting: { dragSort: true },
    refresh: false
  };

  return {
    tableConfig,
    titleBar,
    tableData,
    switching
  };
};

export default useAdminTable;
