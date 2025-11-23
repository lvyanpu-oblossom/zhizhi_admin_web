export default {
  path: "/banner",
  name: "Banner",
  component: () => import("@/views/banner/index.vue"),
  meta: {
    icon: "ri:multi-image-fill",
    showLink: true,
    title: "banner管理",
    rank: 12
  }
} satisfies RouteConfigsTable;
