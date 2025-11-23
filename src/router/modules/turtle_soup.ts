export default {
  path: "/turtle_soup",
  name: "TurtleSoup",
  component: () => import("@/views/turtle_soup/index.vue"),
  meta: {
    icon: "ri:folder-user-fill",
    showLink: true,
    title: "海龟汤管理",
    rank: 11
  }
} satisfies RouteConfigsTable;
