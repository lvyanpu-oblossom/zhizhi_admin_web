import {
  type BookType,
  BookTypeEnum,
  publishChangeTypeDesc,
  publishSmallChangeOptions,
  StoryStatus,
  storyStatusOptions
} from "@/enums/story";
import dayjs from "dayjs";
import { ElImage } from "element-plus";
import {
  type OptionsRow,
  useTable,
  type PlusColumn,
  type TitleBar
} from "plus-pro-components";
import { useRouter } from "vue-router";

const useAdminTable = () => {
  const router = useRouter();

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
      valueType: "select",
      options: storyStatusOptions,
      minWidth: 150,
      render(value) {
        const realValue =
          value > StoryStatus.BasicReviewSuccess
            ? StoryStatus.BasicReviewSuccess
            : value;
        const target = storyStatusOptions.find(
          item => item.value === realValue
        );
        return <el-tag type={target.type}>{target?.label}</el-tag>;
      }
    },
    {
      prop: "autoReviewResult",
      label: "机审结果",
      render: () => {
        return "--";
      },
      minWidth: 100
    },
    {
      prop: "publish_change_type",
      label: "上传类别",
      minWidth: 140,
      render: value => {
        const tagInfo: OptionsRow = value
          ? publishSmallChangeOptions.includes(value)
            ? {
                label: "重复上传-小改",
                type: "warning"
              }
            : {
                label: "重复上传-大改",
                type: "danger"
              }
          : {
              label: "首次上传",
              type: "info"
            };
        return <el-tag type={tagInfo.type}>{tagInfo.label}</el-tag>;
      }
    },
    {
      prop: "publish_change_desc",
      label: "上传备注",
      minWidth: 200,
      render: (value, { row }) => {
        return value
          ? `${publishChangeTypeDesc[row.publish_change_type]}：${value}`
          : "--";
      }
    },
    {
      prop: "cover",
      label: "封面",
      minWidth: 120,
      valueType: "img",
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
      prop: "book_type",
      label: "内容类型",
      minWidth: 120,
      render: value => {
        return (
          <el-tag type="primary">
            {(value as BookType) === BookTypeEnum.Short
              ? "短篇"
              : (value as BookType) === BookTypeEnum.Recreation
                ? "二次创作"
                : "未知"}
          </el-tag>
        );
      }
    },
    {
      prop: "tags",
      label: "标签",
      minWidth: 200,
      render: value => {
        return (
          <>
            {value
              ? value.map(item => (
                  <el-tag class="mr-1 mb-1" type="info" key={item}>
                    {item}
                  </el-tag>
                ))
              : "--"}
          </>
        );
      }
    },
    {
      prop: "previewContent",
      label: "正文",
      render: (value, { row }) => {
        return (
          <el-link
            type="primary"
            onClick={() => {
              // 使用命名路由生成URL，避免硬编码路径
              const url = router.resolve({
                name: "StoryContent",
                params: { id: row.id }
              }).href;

              // 打开新标签页
              window.open(url, "_blank");
            }}
          >
            查看原文
          </el-link>
        );
      },
      minWidth: 100
    },
    {
      prop: "author_id",
      label: "用户ID",
      minWidth: 200,
      render: value => {
        return <el-link type="primary">{value}</el-link>;
      }
    },
    {
      prop: "created_at",
      label: "提交时间",
      minWidth: 200,
      render: value => {
        return dayjs(value * 1000).format("YYYY-MM-DD HH:mm:ss");
      }
    },
    {
      prop: "name",
      label: "审核人",
      minWidth: 100,
      // render: (value, { row }) => {
      //   return row.status > 5 ? value : "--";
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
        return row.status > StoryStatus.UnderBasicReview
          ? dayjs(value * 1000).format("YYYY-MM-DD HH:mm:ss")
          : "--";
      }
    },
    {
      prop: "comments",
      label: "备注",
      minWidth: 200,
      render: (value, { row }) => {
        return row.status > StoryStatus.UnderBasicReview ? value : "--";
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
    loadingStatus
  };
};

export default useAdminTable;
