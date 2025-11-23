import { useTable, type PlusColumn, type TitleBar } from "plus-pro-components";
import { ref } from "vue";
import type { TableItemType } from "./type";
import { addDialog } from "@/components/ReDialog";
import { isImageUrl } from "@/utils/isFileType";

const useAdminTable = () => {
  /** 是否切换中 */
  const switching = ref(false);

  const showDetail = (rowData: TableItemType) => {
    addDialog({
      title: "愿望清单详情",
      width: "80%",
      contentRenderer: () => {
        return (
          <div class="flex flex-col gap-[20px]">
            <div class="flex gap-[20px]">
              <span>文字许愿内容：</span>
              <span class="text-[#333]">{rowData.wish_text}</span>
            </div>
            <div class="flex flex-col gap-[20px]">
              <span>视频图片许愿内容：</span>
              <div class="flex flex-wrap gap-[10px] w-full">
                {(rowData.wish_list || []).map(item => {
                  return isImageUrl(item) ? (
                    <img
                      class="w-[23%] object-cover rounded-[10px]"
                      src={item}
                      alt=""
                    />
                  ) : (
                    <video
                      class="w-[23%] object-cover rounded-[10px]"
                      src={item}
                      controls
                    ></video>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }
    });
  };

  /** 原始table配置 */
  const { tableData, pageInfo, total, loadingStatus } = useTable();

  /**
   * 表格配置
   */
  const tableConfig: PlusColumn[] = [
    {
      prop: "user_id",
      label: "用户ID",
      minWidth: 200
    },
    {
      prop: "wish_time",
      label: "愿望时间",
      minWidth: 200
    },
    {
      prop: "wish_list",
      label: "愿望清单",
      minWidth: 200,
      render(_value, { row }) {
        const rowData = row as TableItemType;
        console.log(rowData);

        return (
          <el-link type="primary" onClick={() => showDetail(rowData)}>
            查看
          </el-link>
        );
      }
    }
  ];

  /**
   * 标题栏配置
   */
  const titleBar: TitleBar = {
    title: "愿望清单列表",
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
    switching
  };
};

export default useAdminTable;
