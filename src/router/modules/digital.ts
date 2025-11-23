export default {
  path: "/story/digital",
  name: "StoryDigital",
  component: () => import("@/views/digital/index.vue"),
  meta: {
    icon: "ri:folder-user-fill",
    showLink: true,
    title: "数字人审核",
    rank: 11
  }
} satisfies RouteConfigsTable;
