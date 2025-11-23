export default {
  path: "/activity",
  name: "Activity",
  component: () => import("@/views/activity/index.vue"),
  meta: {
    icon: "ri:flag-fill",
    showLink: true,
    title: "活动管理",
    rank: 12
  }
} satisfies RouteConfigsTable;
