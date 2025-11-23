export default {
  path: "/story/generate-story",
  name: "GenerateStory",
  component: () => import("@/views/generate-story/index.vue"),
  meta: {
    icon: "ri:ai-generate-text",
    showLink: true,
    title: "生成作品审核",
    rank: 10
  }
} satisfies RouteConfigsTable;
