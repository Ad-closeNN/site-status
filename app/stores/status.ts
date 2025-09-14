import { defineStore } from "pinia";
import type { MonitorsDataResult, SiteLangType, SiteType } from "~~/types/main";

// 排序类型定义
export type SortType = "name" | "status" | "type" | "percent" | "none";
export type SortOrder = "asc" | "desc";

export const useStatusStore = defineStore(
  "status",
  () => {
    // 登录状态
    const loginStatus = ref<boolean>(false);
    // 站点状态
    const siteStatus = ref<SiteType>("loading");
    // 站点数据
    const siteData = ref<MonitorsDataResult>();
    // 滚动高度
    const scrollTop = ref<number>(0);
    // 站点语言
    const siteLang = ref<SiteLangType>("zh-CN");
    // 排序类型
    const sortType = ref<SortType>("name");
    // 排序顺序
    const sortOrder = ref<SortOrder>("asc");

    return { 
      loginStatus, 
      siteStatus, 
      siteData, 
      scrollTop, 
      siteLang, 
      sortType, 
      sortOrder 
    };
  },
  {
    persist: {
      storage: piniaPluginPersistedstate.localStorage(),
      pick: ["siteLang", "sortType", "sortOrder"],
    },
  },
);
