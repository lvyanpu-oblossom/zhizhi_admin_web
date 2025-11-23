const { VITE_HIDE_HOME } = import.meta.env;
const Layout = () => import("@/layout/index.vue");

export default {
  path: "/",
  name: "Home",
  component: Layout,
  redirect: "/agent",
  meta: {
    icon: "ri:user-follow-fill",
    title: "首页",
    rank: 0
  },
  children: [
    {
      path: "/agent",
      name: "Agent",
      component: () => import("@/views/agent/index.vue"),
      meta: {
        title: "智能体管理",
        showLink: VITE_HIDE_HOME === "true" ? false : true
      }
    }
  ]
} satisfies RouteConfigsTable;
