import { closeAllMessage, message } from "@/utils/message";
import { cloneDeep } from "@pureadmin/utils";
import {
  type ActionBarButtonsRow,
  type ButtonsCallBackParams,
  type PlusTableInstance,
  type TableFormRefRow,
  useTable
} from "plus-pro-components";
import { nextTick, type Ref, ref } from "vue";

/**
 * 统一回调类型
 */
export type CbFn = (data: ButtonsCallBackParams) => void;

export interface UseEditActionButtonParams<T> {
  /** 表格数据 */
  tableData: Ref<T>;

  /** 编辑状态下可以修改的字段 */
  canEditField: string[];

  /** 除了编辑、取消、保存按钮之外的其他按钮 */
  extButtons?: ActionBarButtonsRow[];

  /** 支持内置编辑、取消、保存按钮的回调 */
  handle?: {
    /** 保存按钮的回调 */
    cbSave?: CbFn;

    /** 编辑按钮的回调 */
    cbEdit?: CbFn;

    /** 取消按钮的回调 */
    cbCancel?: CbFn;
  };
}

/**
 * 表格行内编辑hooks封装（只适用于表格行内编辑）
 * 表格内已经将 编辑、取消、保存 的基础操作已经处理好，无需关注表格的交互，每个按钮都支持回调进行处理业务逻辑。
 * 1. 表格内置封装编辑、取消、保存按钮
 * 2. 支持自定义按钮
 * 3. 支持内置编辑、取消、保存按钮的回调。
 */
const useEditActionButton = <T extends Record<string, any>[] = any>({
  tableData,
  canEditField,
  handle,
  extButtons
}: UseEditActionButtonParams<T>) => {
  const { cbSave, cbEdit, cbCancel } = handle;
  const { buttons } = useTable();
  const actionButtonShow = ref<boolean[]>([]);
  let currentEditRowData = null;

  /**
   * 更新action-bar按钮展示状态
   */
  const changActionButtonShow = ({ rowId, rowIndex, visible }) => {
    tableData.value.forEach(item => {
      if (item.id === rowId) actionButtonShow.value[rowIndex] = visible;
    });
  };

  /**
   * 获取是否有编辑状态的行
   * @param showMessage 是否提示
   * @returns boolean
   * - true表示表格中有正在编辑的行
   * - false表示没有
   */
  const hasEditStatusRow = (showMessage = true): boolean => {
    const has = actionButtonShow.value.some(item => item === true);
    if (has && showMessage)
      message("当前有正在编辑的行，请处理！", {
        type: "warning",
        duration: 4000
      });
    return has;
  };

  /**
   * 取消回调
   * 内置功能：
   * 1. 取消正在编辑行的编辑状态
   * 2. 重置当前行的数据
   * 3. 改变当前行按钮的展示状态
   * 4. 支持业务回调，同时会透传当前数据
   */
  const handleCancel = (data: ButtonsCallBackParams) => {
    const {
      row: { id: rowId },
      index: rowIndex,
      formRefs
    } = data;
    changActionButtonShow({ rowId, rowIndex, visible: false });
    formRefs?.forEach((item: TableFormRefRow) => {
      item.stopCellEdit();
    });
    tableData.value[rowIndex] = cloneDeep(currentEditRowData);
    currentEditRowData = null;
    cbCancel && cbCancel(data);
  };

  /**
   * 保存回调
   * 内置功能：
   * 1. 表单校验
   * 2. 表单校验成功后会取消正在编辑行的编辑状态
   * 3. 表单校验成功后改变当前行按钮的展示状态
   * 4. 支持业务回调，同时会透传当前数据
   */
  const handleSave = async (data: ButtonsCallBackParams) => {
    try {
      const {
        row: { id: rowId },
        index: rowIndex,
        formRefs
      } = data;

      if (formRefs) {
        await Promise.all(
          formRefs?.map((item: TableFormRefRow) =>
            item.formInstance.value?.validate()
          )
        );
        changActionButtonShow({ rowId, rowIndex, visible: false });
        formRefs?.forEach((item: TableFormRefRow) => {
          item.stopCellEdit();
        });
        // 提交表单
        // todo
        cbSave && cbSave(data);
      }
    } catch (errors: any) {
      console.log(errors, "errors");
      closeAllMessage();
      const values: any[] = Object.values(errors);

      message(values[0]?.[0]?.message || "请完整填写表单并再次提交！", {
        type: "warning"
      });
    }
  };

  /**
   * 编辑回调
   * 内置功能：
   * 1. 克隆当前行数据
   * 2. 改变当前行按钮的展示状态
   * 3. 基于传入的 `canEditField` 字段，处理当前单元格的编辑状态
   * 4. 支持业务回调，同时会透传当前数据
   */
  const handleEdit = (data: ButtonsCallBackParams) => {
    if (hasEditStatusRow()) return;
    const {
      row: { id: rowId },
      index: rowIndex,
      formRefs
    } = data;
    currentEditRowData = cloneDeep(tableData.value[rowIndex]);
    changActionButtonShow({ rowId, rowIndex, visible: true });
    formRefs?.forEach((item: TableFormRefRow) => {
      if (rowId) {
        // 有Id的场景为更新场景，只有部分字段可以编辑
        if (canEditField.includes(item.prop)) item.startCellEdit();
      } else {
        item.startCellEdit();
      }
    });
    cbEdit && cbEdit(data);
  };

  buttons.value = [
    {
      text: "取消",
      code: "cancel",
      props: {
        type: "warning"
      },
      show: (_, index) => !!actionButtonShow.value[index],
      onClick: handleCancel
    },
    {
      text: "保存",
      code: "save",
      props: {
        type: "primary"
      },
      show: (_, index) => !!actionButtonShow.value[index],
      onClick: handleSave
    },
    {
      text: "编辑",
      code: "edit",
      props: { type: "primary" },
      show: (_, index) => !actionButtonShow.value[index],
      onClick: handleEdit
    },
    ...(extButtons ?? []).map(item => {
      item.show = (_, index) => !actionButtonShow.value[index];
      return item;
    })
  ];

  /**
   * 新建一行
   * 内置功能：
   * 1. 校验是否有正在编辑的数据
   * 2. 支持业务回调，同时会透传当前数据
   * 3. 回调处理完成后，调用编辑的方法，将当前行修改为编辑状态
   */
  const handleAdd = (plusTableInstance: PlusTableInstance, cb) => {
    if (hasEditStatusRow()) return;
    cb();
    nextTick(() => {
      handleEdit({
        formRefs: plusTableInstance.formRefs[0],
        row: tableData.value[0],
        index: 0
      } as unknown as ButtonsCallBackParams);
    });
  };

  return { buttons, actionButtonShow, hasEditStatusRow, handleAdd };
};

export default useEditActionButton;
