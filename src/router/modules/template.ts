export default {
  path: "/template",
  // redirect: "/template/js",
  meta: {
    icon: "ri/information-line",
    showLink: false,
    title: "crud模板",
    rank: 9
  },
  children: [
    {
      path: "/template/js",
      redirect: "/template/js/dialog",
      meta: {
        title: "js版本"
      },
      children: [
        {
          path: "/template/js/dialog",
          name: "jsDialog",
          component: () => import("@/views/template/js/dialog/index.vue"),
          meta: {
            title: "弹窗式crud"
          }
        },
        {
          path: "/template/js/drawer",
          name: "jsDrawer",
          component: () => import("@/views/template/js/drawer/index.vue"),
          meta: {
            title: "抽屉式crud"
          }
        },
        {
          path: "/template/js/table-edit",
          name: "jsTableEdit",
          component: () => import("@/views/template/js/table-edit/index.vue"),
          meta: {
            title: "表格内编辑crud"
          }
        }
      ]
    },
    {
      path: "/template/ts",
      redirect: "/template/ts/dialog",
      meta: {
        title: "ts版本"
      },
      children: [
        {
          path: "/template/ts/dialog",
          name: "tsDialog",
          component: () => import("@/views/template/ts/dialog/index.vue"),
          meta: {
            title: "弹窗式crud"
          }
        },
        {
          path: "/template/ts/drawer",
          name: "tsDrawer",
          component: () => import("@/views/template/ts/drawer/index.vue"),
          meta: {
            title: "抽屉式crud"
          }
        },
        {
          path: "/template/ts/table-edit",
          name: "tsTableEdit",
          component: () => import("@/views/template/ts/table-edit/index.vue"),
          meta: {
            title: "表格内编辑crud"
          }
        }
      ]
    }
  ]
} satisfies RouteConfigsTable;
