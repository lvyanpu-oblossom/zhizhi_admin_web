/**
 * Namespace Api
 *
 * 所有和后端交互类型
 */
declare namespace Api {
  /**
   * 接口请求公共参数（无参数或者参数为空）
   */
  type BaseEmptyParams = object | null;

  /**
   * 接口请求传入公共请求参数（包含分页参数）
   */
  interface BasePageParams {
    /** 页码 */
    page: number;
    /** 每页请求量 */
    limit: number;
  }

  /**
   * 接口请求传入公共请求参数（包含分页参数）
   */
  interface EchoPageParams {
    /** 页码 */
    page: number;
    /** 每页请求量 */
    page_size: number;
  }

  /**
   * 接口请求公共返回类型
   */
  interface BaseResponse<T> {
    /**
     * 接口请求状态，true为成功 false为失败
     */
    success: boolean;
    /** 业务数据 */
    data: T;
    [k: string]: any;
  }

  /**
   * 非业务场景使用，仅供基础模板使用
   */
  namespace Temp {
    /**
     * 基础数据模型
     */
    interface Temp {
      id: number;
      name: string;
      address: string;
      status: number;
    }

    type TempTable = Omit<Temp, "">;

    /** 列表请求参数 */
    type TempListParams = {
      data: Pick<TempTable, "name" | "status">;
    } & Api.BasePageParams;

    /** 列表请求返回数据 */
    type TempListRes = BaseResponse<{
      list: Array<TempTable>;
      total: number;
    }>;

    /** 修改状态类型 */
    type TempChangeStatusParams = Pick<TempTable, "id" | "status">;
  }
}
