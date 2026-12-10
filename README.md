# wpsform-proxy

国内可访问的 Render 反向代理，把请求转发给 Cloudflare Worker 上的「志愿表单助手」。

- 无数据库、无密钥、不保存任何用户数据
- `/__ping` 用于健康检查和保活
- 目标：`wpsform-app.714945046.workers.dev`，失败时回退到 `wps.303world.ccwu.cc`

## 部署

1. 打开 <https://dashboard.render.com>（国内实测可访问）
2. 用 GitHub 登录
3. New → Blueprint
4. 选择仓库 `303world/wpsform-proxy`
5. Apply，等待部署完成
6. 得到 `https://wpsform-proxy-xxxx.onrender.com`

免费 plan 会在 15 分钟无流量后休眠。用 Cloudflare Worker Cron 每 5 分钟请求一次 `/__ping` 保活。
