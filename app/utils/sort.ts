import type { SiteStatusType } from "~~/types/main";
import type { SortType, SortOrder } from "~/stores/status";

/**
 * 站点数据排序函数
 * @param sites 站点数据数组
 * @param sortType 排序类型
 * @param sortOrder 排序顺序
 * @returns 排序后的站点数据数组
 */
export const sortSiteData = (
  sites: SiteStatusType[],
  sortType: SortType,
  sortOrder: SortOrder
): SiteStatusType[] => {
  if (sortType === "none") {
    return sites;
  }

  const sortedSites = [...sites].sort((a, b) => {
    let comparison = 0;

    switch (sortType) {
      case "name":
        // 按名称进行自然语言排序
        comparison = a.name.localeCompare(b.name, 'zh-CN', { 
          numeric: true, 
          sensitivity: 'base' 
        });
        break;
      
      case "status":
        // 按状态排序：正常(2) > 未知(1) > 暂停(0) > 错误(8,9)
        const statusOrder = { 2: 0, 1: 1, 0: 2, 8: 3, 9: 3 };
        comparison = (statusOrder[a.status] || 4) - (statusOrder[b.status] || 4);
        break;
      
      case "type":
        // 按类型排序
        comparison = a.type - b.type;
        break;
      
      case "percent":
        // 按可用性百分比排序
        comparison = a.percent - b.percent;
        break;
      
      default:
        comparison = 0;
    }

    // 如果主排序条件相同，按名称进行次要排序
    if (comparison === 0 && sortType !== "name") {
      comparison = a.name.localeCompare(b.name, 'zh-CN', { 
        numeric: true, 
        sensitivity: 'base' 
      });
    }

    return sortOrder === "desc" ? -comparison : comparison;
  });

  return sortedSites;
};
