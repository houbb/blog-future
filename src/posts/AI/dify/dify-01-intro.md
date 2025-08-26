---

title:  dify 入门例子
date: 2025-8-26
categories: [AI]
tags: [ai, agent ]
published: true
---


你这个问题问得很好 👍
Dify 本身是一个开源的 **AI 应用开发平台**，官方推荐的部署方式是通过 **Docker / Docker Compose** 来启动。如果你要在 Windows 本地安装，主要有两种方案：

---

## 🚀 方案一：最简单的（推荐）

### 使用 **WSL2 + Docker Desktop**

1. **开启 WSL2**

   * 在 Windows 中启用 WSL 和虚拟化
   * 安装一个 Linux 发行版（推荐 Ubuntu）
   * 参考微软文档：[安装 WSL](https://learn.microsoft.com/zh-cn/windows/wsl/install)

2. **安装 Docker Desktop**

   * 下载地址：[Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)
   * 安装时勾选 `Use the WSL 2 based engine`
   * 安装完成后在 WSL2 (Ubuntu) 中能正常用 `docker` 命令即可。

3. **拉取 Dify 仓库**

   ```bash
   git clone https://github.com/langgenius/dify.git
   cd dify
   ```

4. **启动 Dify**

   ```bash
   cd docker
   cp .env.example .env
   docker compose up -d
   ```

5. **访问服务**

   * 默认端口是 `http://localhost:3000`
   * 注册账号后，就能进入 Dify 控制台。

