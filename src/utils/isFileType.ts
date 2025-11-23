/**
 * 判断链接是否为图片
 * @param url 文件链接
 * @returns 是否为图片
 */
export function isImageUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;

  // 常见图片格式扩展名
  const imageExtensions = [
    "jpg",
    "jpeg",
    "png",
    "gif",
    "bmp",
    "webp",
    "svg",
    "tiff"
  ];

  // 提取文件扩展名并转为小写
  const extension = url.split(".").pop()?.toLowerCase() || "";

  return imageExtensions.includes(extension);
}

/**
 * 判断链接是否为视频
 * @param url 文件链接
 * @returns 是否为视频
 */
export function isVideoUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;

  // 常见视频格式扩展名
  const videoExtensions = ["mp4", "avi", "mov", "wmv", "flv", "webm", "mkv"];

  // 提取文件扩展名并转为小写
  const extension = url.split(".").pop()?.toLowerCase() || "";

  return videoExtensions.includes(extension);
}
