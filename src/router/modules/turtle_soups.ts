export default {
  path: "/turtle_soups",
  name: "TurtleSoups",
  component: () => import("@/views/turtle_soups/index.vue"),
  meta: {
    icon: "ri:multi-image-fill",
    showLink: true,
    title: "海龟汤管理",
    rank: 12
  }
} satisfies RouteConfigsTable;
