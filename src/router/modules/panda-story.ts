export default {
  path: "/story/panda-story",
  name: "PandaStory",
  component: () => import("@/views/panda-story/index.vue"),
  meta: {
    icon: "ri:account-box-2-fill",
    showLink: true,
    title: "熊猫写作作品审核",
    rank: 9
  }
} satisfies RouteConfigsTable;
