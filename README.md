# zhizhi_admin_web

## 项目说明

本项目基于开源项目[vue-pure-admin](https://github.com/pure-admin/vue-pure-admin)中的精简版[pure-admin-thin](https://github.com/pure-admin/pure-admin-thin)框架进行开发。
详细介绍请查看[项目文档](https://pure-admin.cn/)

## 环境配置

1. node: ^18.18.0 || ^20.9.0 || >=22.0.0
2. pnpm: >=9

## 快速开始

1. 安装依赖

```bash
pnpm i
# 或者
npm i
```

2. 启动项目

```bash
pnpm dev
# 或者
npm run dev
```

3. 打包项目

```bash
pnpm build
# 或者
npm run build
```

4. 提交代码
   > 代码提交基于[commitizen](https://commitizen.cn/)规范，请按照规范提交代码
   > 执行下面命令会按照交互式的方式进项代码提交，同时会对提交代码格式进行校验

```bash
pnpm cz
# 或者
npm run cz
```

## 快速创建crud模板

> 在项目中可以通过执行命令快速创建crud模板(如果有需要的话)
> 执行过程中可以选择使用ts还是js版本。(建议使用ts)

```bash
pnpm crud
# 或者
npm run crud
```

## 其他依赖说明

1. 项目css样式已经通过tailwindcss进行编写，也可以使用css进行编写。
2. 项目已经集成plus-pro-components组件（也是基于element-plus）。可以通过配置的方式去写组件，可以显著的提升制作 CRUD 页面的效率。非常方便。详情参考[plus-pro-components](https://plus-pro-components.com/)
