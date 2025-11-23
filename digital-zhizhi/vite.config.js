import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 8090,
    host: "0.0.0.0",
    open: true,
    hmr: {
      overlay: true
    },
    proxy: {
      "/replica": {
        target: "https://hostalloc-fokhaqybzw.cn-zhangjiakou.fcapp.run",
        changeOrigin: true
        //rewrite: (path) => path.replace(/^\/writer/, '') // 移除代理路径前缀
      }
    }
  }
});
