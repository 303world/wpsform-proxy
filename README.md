# wpsform-proxy

国内可访问的反向代理，把请求转发给 Cloudflare Worker 上的「志愿表单助手」。后端和定时提交仍在 Cloudflare Durable Object，代理不保存任何数据。

## 部署到 Back4App Containers（免费、无需信用卡）

1. 打开 <https://www.back4app.com/web-deployment-platform>，用 GitHub 登录。
2. Containers → New Container → 选择仓库 `303world/wpsform-proxy`。
3. Dockerfile 路径保持 `/Dockerfile`，端口填 `10000`，计划选 **Free**。
4. Deploy，等构建完成。
5. 得到 `https://<容器名>.b4a.run`，用它打开就是完整站点。

免费计划没有时间限制；实例长时间无请求可能休眠，首次访问会冷启动几秒。`/__ping` 可用于保活。

## 部署到 Render（$0，但需要绑卡验证）

1. 打开 <https://dashboard.render.com>，New → Blueprint。
2. 选择仓库 `303world/wpsform-proxy`。
3. Apply，等部署完成，得到 `https://xxxx.onrender.com`。

## 说明

- 目标：`wpsform-app.714945046.workers.dev`，失败时回退到 `wps.303world.ccwu.cc`。
- `/__ping` 健康检查。
- 只做转发，不存 Cookie、不存答案。
