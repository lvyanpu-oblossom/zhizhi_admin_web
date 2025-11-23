export default {
  path: "/wish/feedback",
  name: "WishFeedback",
  component: () => import("@/views/wish-feedback/index.vue"),
  meta: {
    icon: "ri:list-view",
    showLink: true,
    title: "愿望清单管理",
    rank: 12
  }
} satisfies RouteConfigsTable;
