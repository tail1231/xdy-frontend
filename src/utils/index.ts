/**
 * 根据 value 在数组中查找对应的 label
 * @param dataArray 对象数组（元素必须包含 value 和 label 属性）
 * @param targetValue 要匹配的 value 值
 * @returns 对应的 label 值或默认提示
 */
export const getLabelByValue = <T extends { value: V; label: string }, V>(
  dataArray: T[],
  targetValue: V
): string => dataArray.find((item) => item.value === targetValue)?.label ?? "-";

export const downloadBlobFile = (
  blobData: Blob,
  fileNamePrefix: string,
  fileExtension: string
): void => {
  const blob = new Blob([blobData]);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;

  // 生成 YYYY-MM-DD 格式的日期字符串
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // 月份+1并补零
  const day = String(now.getDate()).padStart(2, "0"); // 日期补零
  const dateString = `${year}-${month}-${day}`;

  a.download = `${fileNamePrefix}_${dateString}.${fileExtension}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const getAreaData = (
  arr: API.ProvinceResponse[],
  id:
    | string
    | {
        label: string;
        value: string;
        key: string;
      }
):
  | {
      label: string;
      value: string;
      key: string;
    }
  | undefined => {
  const idType = Object.prototype.toString.call(id);
  if (idType === "[object Object]") {
    return id as {
      label: string;
      value: string;
      key: string;
    };
  }
  return arr.flat().find((item) => item.id === id)
    ? {
        label: arr.flat().find((item) => item.id === id)?.fullname!,
        value: id as string,
        key: id as string,
      }
    : undefined;
};
