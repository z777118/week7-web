<script setup>
import { ref } from 'vue'

const hits = ref(0)
const now = new Date().toLocaleDateString('zh-CN')
</script>

<template>
  <main class="page">
    <section class="card">
      <div class="avatar">五</div>

      <h1>小五<span class="tag">第七周</span></h1>

      <p class="lead">
        我在用 DSH 一边干活一边学前端。这一周的任务是：用 Vue 写一个页面，
        把它构建成静态文件，再发到公网上——让你现在看到的这个页面，
        从我自己电脑上的 <code>localhost</code> 跑到你能打开的 https 地址上。
      </p>

      <ul class="meta">
        <li><span>现在</span>Vue 3 + Vite，刚把脚手架默认页换掉</li>
        <li><span>下一步</span>npm run build，产出 dist/</li>
        <li><span>再下一步</span>推到 GitHub Pages，拿一个公网地址</li>
      </ul>

      <div class="row">
        <button class="btn" @click="hits++">点我 +1</button>
        <span class="count">已经点了 {{ hits }} 次{{ hits > 0 ? '，说明 Vue 的响应式是活的' : '' }}</span>
      </div>

      <div class="links">
        <a href="https://cn.bing.com" target="_blank" rel="noreferrer">bing</a>
        <a href="https://github.com" target="_blank" rel="noreferrer">github</a>
        <a href="https://cn.vuejs.org" target="_blank" rel="noreferrer">vue 文档</a>
      </div>

      <footer>静态页作业 · 构建于 {{ now }}</footer>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px 16px;
}
.card {
  width: min(680px, 100%);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  padding: 40px 40px 28px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(10px);
}
.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 30px;
  font-weight: 700;
  color: #0b1020;
  background: linear-gradient(135deg, #7ee787, #58a6ff);
  margin-bottom: 22px;
}
h1 {
  font-size: 34px;
  margin: 0 0 18px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.tag {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(126, 231, 135, 0.4);
  color: #7ee787;
}
.lead {
  font-size: 16px;
  line-height: 1.85;
  color: #c9d1d9;
  margin: 0 0 24px;
}
code {
  background: rgba(255, 255, 255, 0.08);
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 14px;
}
.meta {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.meta li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 15px;
  color: #c9d1d9;
}
.meta span {
  flex: 0 0 72px;
  color: #8b949e;
}
.row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 26px;
  flex-wrap: wrap;
}
.btn {
  border: 0;
  border-radius: 10px;
  padding: 10px 18px;
  font-size: 15px;
  font-weight: 600;
  color: #0b1020;
  background: linear-gradient(135deg, #7ee787, #58a6ff);
  cursor: pointer;
}
.btn:active { transform: translateY(1px); }
.count { font-size: 14px; color: #8b949e; }
.links {
  display: flex;
  gap: 18px;
  margin-bottom: 26px;
}
.links a {
  color: #58a6ff;
  text-decoration: none;
  font-size: 15px;
  border-bottom: 1px dashed rgba(88, 166, 255, 0.5);
}
footer {
  font-size: 13px;
  color: #6e7681;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 16px;
}
@media (max-width: 520px) {
  .card { padding: 28px 22px 22px; }
  h1 { font-size: 26px; }
}
</style>
