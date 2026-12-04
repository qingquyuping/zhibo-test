/**
 * 站点统一配置 —— 所有数据入口都在这里
 * ─────────────────────────────────────────────
 * 改完保存、刷新页面即可；观看链接里的参数优先级更高。
 *
 * apiBase  后端接口地址（阿里云 ECS 上的 ws-server）：
 *           · https://chat.qweer.cn
 *           · 留空 = 本机互通/读 products.js
 *
 * streamUrl 默认播放地址（HLS/MP4 直链）；开播页生成的链接会覆盖它。
 * room      默认房间号，一场直播一个房间。
 * viewers   观众页虚拟在线人数（≥10000；开播页真实在线不受影响）。
 * mirror    开播页默认开启「本机镜像到观看页」。
 * chatPoll  true = 弹幕用 3 秒轮询（WebSocket 连不上时的兜底）。
 * wsBase    弹幕 WebSocket 服务地址，例 wss://chat.qweer.cn。
 * notice    观看页顶部公告。
 * startAt   开播时间，如 "20:00" 或 "2026-12-05 20:00"；观看页会显示倒计时。
 */
window.ZHIBO_CONFIG = {
  siteName: '聚光精选',
  domain: 'qweer.cn',
  publicBase: 'https://qweer.cn',

  apiBase: 'https://chat.qweer.cn',

  streamUrl: '',
  room: 'live',
  viewers: 12800,
  mirror: true,
  chatPoll: true,
  wsBase: 'wss://chat.qweer.cn',
  notice: '每晚 20:00 开播，关注不迷路',
  startAt: '20:00'
};
