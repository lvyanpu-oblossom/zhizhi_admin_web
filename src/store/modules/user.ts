import { defineStore } from "pinia";
import {
  type userType,
  store,
  router,
  resetRouter,
  routerArrays,
  storageLocal
} from "../utils";
import {
  type UserResult,
  type RefreshTokenResult,
  //getLogin,
  refreshTokenApi
} from "@/api/user";
import { useMultiTagsStoreHook } from "./multiTags";
import { type DataInfo, setToken, removeToken, userKey } from "@/utils/auth";

export const useUserStore = defineStore("pure-user", {
  state: (): userType => ({
    // 头像
    avatar: storageLocal().getItem<DataInfo<number>>(userKey)?.avatar ?? "",
    // 用户名
    username: storageLocal().getItem<DataInfo<number>>(userKey)?.username ?? "",
    // 昵称
    nickname: storageLocal().getItem<DataInfo<number>>(userKey)?.nickname ?? "",
    // 页面级别权限
    roles: storageLocal().getItem<DataInfo<number>>(userKey)?.roles ?? [],
    // 按钮级别权限
    permissions:
      storageLocal().getItem<DataInfo<number>>(userKey)?.permissions ?? [],
    // 是否勾选了登录页的免登录
    isRemembered: false,
    // 登录页的免登录存储几天，默认7天
    loginDay: 7
  }),
  actions: {
    /** 存储头像 */
    SET_AVATAR(avatar: string) {
      this.avatar = avatar;
    },
    /** 存储用户名 */
    SET_USERNAME(username: string) {
      this.username = username;
    },
    /** 存储昵称 */
    SET_NICKNAME(nickname: string) {
      this.nickname = nickname;
    },
    /** 存储角色 */
    SET_ROLES(roles: Array<string>) {
      this.roles = roles;
    },
    /** 存储按钮级别权限 */
    SET_PERMS(permissions: Array<string>) {
      this.permissions = permissions;
    },
    /** 存储是否勾选了登录页的免登录 */
    SET_ISREMEMBERED(bool: boolean) {
      this.isRemembered = bool;
    },
    /** 设置登录页的免登录存储几天 */
    SET_LOGINDAY(value: number) {
      this.loginDay = Number(value);
    },
    /** 登入 */
    async loginByUsername(data) {
      return new Promise<UserResult>((resolve, reject) => {
        // getLogin(data)
        //   .then(data => {
        //     if (data?.success) setToken(data.data);
        //     resolve(data);
        //   })
        //   .catch(error => {
        //     reject(error);
        //   });

        if (data?.password != "zhiai_bc6c586bd44d") {
          reject("密码错误！");
          return;
        }

        const result: UserResult = {
          data: {
            avatar: "",
            nickname: "管理员",
            username: "管理员",
            roles: [],
            permissions: [],
            accessToken:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHAiOiJ3cml0ZXIiLCJleHAiOjM1NjIzMjI5NzUsImlhdCI6MTc2MjMyMjk3NSwibmFtZSI6IuS9nOWutl9KejlGSUYiLCJzdWIiOiIxOTM5OTc4MDYzNTIxNTE3NTY4In0.2KIGk7WDYE2-SAQ8iBeQAKS4yXHl3orlihW-aqx-Epg",
            // expires: new Date(Date.now() + 10000),
            expires: new Date(7 * 24 * 60 * 60 * 1000 + Date.now()),
            refreshToken:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcHAiOiJ3cml0ZXIiLCJleHAiOjM1NjIzMjI5NzUsImlhdCI6MTc2MjMyMjk3NSwibmFtZSI6IuS9nOWutl9KejlGSUYiLCJzdWIiOiIxOTM5OTc4MDYzNTIxNTE3NTY4In0.2KIGk7WDYE2-SAQ8iBeQAKS4yXHl3orlihW-aqx-Epg"
          },
          success: true
        };
        setToken(result.data);
        resolve(result);
      });
    },
    /** 前端登出（不调用接口） */
    logOut() {
      alert("暂时禁用此功能");
      // this.username = "";
      // this.roles = [];
      // this.permissions = [];
      // removeToken();
      // useMultiTagsStoreHook().handleTags("equal", [...routerArrays]);
      // resetRouter();
      // router.push("/login");
    },
    logOutCopy() {
      this.username = "";
      this.roles = [];
      this.permissions = [];
      removeToken();
      useMultiTagsStoreHook().handleTags("equal", [...routerArrays]);
      resetRouter();
      router.push("/login");
    },
    /** 刷新`token` */
    async handRefreshToken(data) {
      return new Promise<RefreshTokenResult>((resolve, reject) => {
        refreshTokenApi(data)
          .then(data => {
            if (data) {
              setToken(data.data);
              resolve(data);
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    }
  }
});

export function useUserStoreHook() {
  return useUserStore(store);
}
