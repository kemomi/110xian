<template>
  <div id="app">
    <header class="app-header">
      <h1>遥遥领先前端语音模拟</h1>
      <nav class="nav-links">
        <router-link to="/phone">手机</router-link>
        <router-link to="/car">车</router-link>
        <router-link to="/cat">猫</router-link>
      </nav>
    </header>

    <main class="app-main">
      <router-view />
    </main>

    <footer class="app-footer">
      <p>点击页面中的元素播放“遥遥领先”音频。</p>
    </footer>
  </div>
</template>

<script setup>
</script>

<style>
:root {
  color-scheme: dark;
  font-family: "Segoe UI", system-ui, sans-serif;
  background: #09121f;
  color: #f8fafc;
}

* {
  box-sizing: border-box;
}

body,
html,
#app {
  margin: 0;
  min-height: 100%;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 0 16px 24px;
}

.app-header {
  padding: 24px 0 12px;
  text-align: center;
}

.app-header h1 {
  margin: 0;
  font-size: clamp(1.8rem, 3vw, 2.7rem);
  letter-spacing: 0.04em;
}

.nav-links {
  margin-top: 18px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}

.nav-links a {
  color: #cbd5e1;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: all 180ms ease;
}

.nav-links a.router-link-active,
.nav-links a:hover {
  color: #0f172a;
  background: #38bdf8;
  border-color: #38bdf8;
}

.app-main {
  flex: 1;
  width: min(100%, 980px);
  margin: 0 auto;
  padding-bottom: 16px;
}

.app-footer {
  margin-top: 16px;
  text-align: center;
  color: #94a3b8;
}
</style>
