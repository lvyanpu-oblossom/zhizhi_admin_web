import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

/**
 * 将utc时间转换成东八区时间
 */
export function utcToCst(utcTime: string) {
  return dayjs.utc(utcTime).add(8, "hour").format("YYYY-MM-DD HH:mm:ss");
}
