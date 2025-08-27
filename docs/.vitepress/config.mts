import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "BLOG",
  base: "/blog/",
  description: "A VitePress Site For My Blog",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    logo: "/logo.png",

    // 目录深度，[2, 6] 表示从第 2 级到第 6 级
    // outline: [2, 6],
    outlineTitle: "目录",
    nav: [
      { text: "Home", link: "/" },
      {
        text: "Examples",
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
        ],
      },
    ],

    // 侧边栏
    // sidebar: undefined,
    sidebar: [
      {
        text: "Examples",
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
          { text: "test", link: "/test" },
        ],
      },
      {
        text: "Examples",
        items: [
          { text: "Markdown Examples", link: "/markdown-examples" },
          { text: "Runtime API Examples", link: "/api-examples" },
        ],
      },
    ],

    // aside: "left",

    socialLinks: [{ icon: "github", link: "https://github.com/jin-lin0" }],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2025 Jinlin He",
    },
  },
});
