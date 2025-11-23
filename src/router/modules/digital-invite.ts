export default {
  path: "/story/digital/invite",
  name: "StoryDigitalInvite",
  component: () => import("@/views/digital-invite/index.vue"),
  meta: {
    icon: "ri:folder-shared-fill",
    showLink: true,
    title: "数字人邀请码管理",
    rank: 12
  }
} satisfies RouteConfigsTable;
