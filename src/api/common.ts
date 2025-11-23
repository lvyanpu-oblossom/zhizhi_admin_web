import { http } from "@/utils/http";

/**
 * 上传图片
 */
export const apiUploadImage = (data: FormData) => {
  return http.request<Api.BaseResponse<Api.Common.UploadImage.UploadRes>>(
    "post",
    "/upload_simple/file",
    {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      data
    }
  );
};
