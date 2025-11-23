declare namespace Api.TurtleSoups {
  interface TurtleSoups {
    /** TurtleSoups ID */
    id: number;
    /** TurtleSoups 智能体ID */
    work_id: number;
    /** TurtleSoups 海龟汤封面 */
    cover: string;
    /** TurtleSoups 海龟汤视频 */
    video_path: string;
    /** TurtleSoups 海龟汤名称 */
    name: string;
    /** TurtleSoups 汤底 */
    answer: string;
    /** TurtleSoups 汤面 */
    question: string;
    /** TurtleSoups 描述 */
    description: string;
    /** TurtleSoups 轮次 */
    round: number;
    /** TurtleSoups 状态 */
    status: string;
    /** TurtleSoups 角色ID */
    agent_id: number;
    /** TurtleSoups 角色名称 */
    agent_name: string;
    /** TurtleSoups 面具ID */
    persona_id: number;
    /** TurtleSoups 面具名称 */
    persona_name: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id: string;
    /** TurtleSoups 背景音乐名称 */
    bgm_name: string;
    /** TurtleSoups 创建时间 */
    created_at: string;
    /** TurtleSoups 更新时间 */
    updated_at: string;
    /** TurtleSoups 删除时间 */
    deleted_at: string;
    /** TurtleSoups 是否已删除 */
    is_deleted: number;
  }

  interface TurtleSoupsSimple {
    value: number;
    label: string;
  }

  type CreateTurtleSoupsReq = {
    /** TurtleSoups 智能体ID */
    work_id?: number;
    /** TurtleSoups 海龟汤封面 */
    cover?: string;
    /** TurtleSoups 海龟汤视频 */
    video_path?: string;
    /** TurtleSoups 海龟汤名称 */
    name?: string;
    /** TurtleSoups 汤底 */
    answer?: string;
    /** TurtleSoups 汤面 */
    question?: string;
    /** TurtleSoups 描述 */
    description?: string;
    /** TurtleSoups 轮次 */
    round?: number;
    /** TurtleSoups 状态 */
    status?: string;
    /** TurtleSoups 角色ID */
    agent_id?: number;
    /** TurtleSoups 角色名称 */
    agent_name?: string;
    /** TurtleSoups 面具ID */
    persona_id?: number;
    /** TurtleSoups 面具名称 */
    persona_name?: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id?: string;
    /** TurtleSoups 背景音乐名称 */
    bgm_name?: string;
  };
  type CreateTurtleSoupsResp = {
    code: number;
    message: string;
    id: number;
  };
  type UpdateTurtleSoupsReq = {
    /** TurtleSoups ID */
    id?: number;
    /** TurtleSoups 智能体ID */
    work_id?: number;
    /** TurtleSoups 海龟汤封面 */
    cover?: string;
    /** TurtleSoups 海龟汤视频 */
    video_path?: string;
    /** TurtleSoups 海龟汤名称 */
    name?: string;
    /** TurtleSoups 汤底 */
    answer?: string;
    /** TurtleSoups 汤面 */
    question?: string;
    /** TurtleSoups 描述 */
    description?: string;
    /** TurtleSoups 轮次 */
    round?: number;
    /** TurtleSoups 状态 */
    status?: string;
    /** TurtleSoups 角色ID */
    agent_id?: number;
    /** TurtleSoups 角色名称 */
    agent_name?: string;
    /** TurtleSoups 面具ID */
    persona_id?: number;
    /** TurtleSoups 面具名称 */
    persona_name?: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id?: number[];
    /** TurtleSoups 背景音乐名称 */
    bgm_name?: string;
  };
  type UpdateTurtleSoupsResp = {
    code: number;
    message: string;
  };
  type DeleteTurtleSoupssReq = {
    ids?: number[];
  };
  type DeleteTurtleSoupssResp = {
    code: number;
    message: string;
  };
  type DeleteTurtleSoupsReq = {
    id?: number;
  };
  type DeleteTurtleSoupsResp = {
    code: number;
    message: string;
  };
  type GetTurtleSoupsListReq = {
    page_no?: number;
    page_size?: number;
    /** TurtleSoups ID */
    id?: number;
    /** TurtleSoups 智能体ID */
    work_id?: number;
    /** TurtleSoups 海龟汤封面 */
    cover?: string;
    /** TurtleSoups 海龟汤视频 */
    video_path?: string;
    /** TurtleSoups 海龟汤名称 */
    name?: string;
    /** TurtleSoups 汤底 */
    answer?: string;
    /** TurtleSoups 汤面 */
    question?: string;
    /** TurtleSoups 描述 */
    description?: string;
    /** TurtleSoups 轮次 */
    round?: number;

    /** TurtleSoups 状态 */
    status?: number;
    /** TurtleSoups 上下架状态 */
    shelve_status?: number;
    /** TurtleSoups 推荐状态 */
    recommend_status?: number;
    /** TurtleSoups 同步状态 */
    synchronize_status?: number;
    /** TurtleSoups 同步时间 */
    synchronize_time?: string;

    /** TurtleSoups 角色ID */
    agent_id?: number;
    /** TurtleSoups 角色名称 */
    agent_name?: string;
    /** TurtleSoups 面具ID */
    persona_id?: number;
    /** TurtleSoups 面具名称 */
    persona_name?: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id?: string;
    /** TurtleSoups 背景音乐名称 */
    bgm_name?: string;
  };
  type GetTurtleSoupsListResp = {
    total: number;
    list: TurtleSoupsListItem[];
  };
  type TurtleSoupsListItem = {
    /** TurtleSoups ID */
    id?: number;
    /** TurtleSoups 智能体ID */
    work_id?: number;
    /** TurtleSoups 海龟汤封面 */
    cover?: string;
    /** TurtleSoups 海龟汤视频 */
    video_path?: string;
    /** TurtleSoups 海龟汤名称 */
    name?: string;
    /** TurtleSoups 汤底 */
    answer?: string;
    /** TurtleSoups 汤面 */
    question?: string;
    /** TurtleSoups 描述 */
    description?: string;
    /** TurtleSoups 轮次 */
    round?: number;
    /** TurtleSoups 状态 */
    status?: string;
    /** TurtleSoups 角色ID */
    agent_id?: number;
    /** TurtleSoups 角色名称 */
    agent_name?: string;
    /** TurtleSoups 面具ID */
    persona_id?: number;
    /** TurtleSoups 面具名称 */
    persona_name?: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id?: string;
    /** TurtleSoups 背景音乐名称 */
    bgm_name?: string;
    /** TurtleSoups 创建时间 */
    created_at?: string;
    /** TurtleSoups 更新时间 */
    updated_at?: string;
    /** TurtleSoups 删除时间 */
    deleted_at?: string;
    /** TurtleSoups 是否已删除 */
    is_deleted?: number;
  };
  type GetTurtleSoupsSimpleListReq = {
    page_no?: number;
    page_size?: number;
    all_option?: number;
  };
  type GetTurtleSoupsSimpleListResp = {
    total: number;
    list: TurtleSoupsSimpleListItem[];
  };
  type TurtleSoupsSimpleListItem = {
    value?: number;
    label?: string;
  };
  type GetTurtleSoupsDetailReq = {
    id?: number;
  };
  type GetTurtleSoupsDetailResp = {
    /** TurtleSoups ID */
    id?: number;
    /** TurtleSoups 智能体ID */
    work_id?: number;
    /** TurtleSoups 海龟汤封面 */
    cover?: string;
    /** TurtleSoups 海龟汤视频 */
    video_path?: string;
    /** TurtleSoups 海龟汤名称 */
    name?: string;
    /** TurtleSoups 汤底 */
    answer?: string;
    /** TurtleSoups 汤面 */
    question?: string;
    /** TurtleSoups 描述 */
    description?: string;
    /** TurtleSoups 轮次 */
    round?: number;
    /** TurtleSoups 状态 */
    status?: string;
    /** TurtleSoups 角色ID */
    agent_id?: number;
    /** TurtleSoups 角色名称 */
    agent_name?: string;
    /** TurtleSoups 面具ID */
    persona_id?: number;
    /** TurtleSoups 面具名称 */
    persona_name?: string;
    /** TurtleSoups 背景音乐ID */
    bgm_id?: string;
    /** TurtleSoups 背景音乐名称 */
    bgm_name?: string;
    /** TurtleSoups 创建时间 */
    created_at?: string;
    /** TurtleSoups 更新时间 */
    updated_at?: string;
    /** TurtleSoups 删除时间 */
    deleted_at?: string;
    /** TurtleSoups 是否已删除 */
    is_deleted?: number;
  };
}
