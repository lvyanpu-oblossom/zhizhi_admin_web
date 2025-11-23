/**
 * 不可使用在业务场景，仅供模板使用
 */
const mockRequest = <T>(data: any) => {
  return new Promise<Api.BaseResponse<T>>(resolve => {
    setTimeout(() => {
      resolve(data);
    }, 300);
  });
};

/**
 * 模拟列表请求
 */
export const apiGetTempList = (params: Api.Temp.TempListParams) => {
  console.log(params);
  return mockRequest<Api.Temp.TempListRes>({
    success: true,
    data: {
      list: [
        {
          id: 1,
          name: "张三",
          address: "北京市朝阳区",
          status: 1
        },
        {
          id: 2,
          name: "李四",
          address: "北京市海淀区",
          status: 0
        },
        {
          id: 3,
          name: "王五",
          address: "北京市东城区",
          status: 1
        },
        {
          id: 4,
          name: "赵六",
          address: "北京市顺义区",
          status: 0
        },
        {
          id: 5,
          name: "钱七",
          address: "北京市房山区",
          status: 1
        },
        {
          id: 6,
          name: "孙八",
          address: "北京市大兴区",
          status: 0
        }
      ],
      total: 6
    }
  });
};

/**
 * 模拟新增
 */
export const apiAddTemp = (data: Api.Temp.TempTable) => {
  console.log(data);
  return mockRequest<Api.Temp.TempListRes>({
    success: true,
    data: null
  });
};

/**
 * 模拟修改
 */
export const apiUpdateTemp = (data: Api.Temp.TempTable) => {
  console.log(data);
  return mockRequest<Api.Temp.TempListRes>({
    success: true,
    data: null
  });
};

/**
 * 模拟删除
 */
export const apiDelTemp = (ids: Api.Temp.TempTable["id"][]) => {
  console.log(ids);
  return mockRequest<Api.Temp.TempListRes>({
    success: true,
    data: null
  });
};

/**
 * 修改状态
 */
export const apiChangeTempStatus = (data: Api.Temp.TempChangeStatusParams) => {
  console.log(data);
  return mockRequest<Api.Temp.TempListRes>({
    success: true,
    data: null
  });
};
