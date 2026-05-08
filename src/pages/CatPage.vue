<template>
  <section class="page cat-page">
    <div class="card">
      <img class="cat-image" :src="catImg" alt="猫" />
      <div class="info-box">
        <div class="field">
          <label>WiFi 名称</label>
          <input type="text" readonly value="wifi-遥遥领先" />
        </div>
        <div class="field">
          <label>密码</label>
          <input type="text" readonly value="12345678" />
        </div>
        <button class="action-button" @click="handleConnect" :disabled="connecting">
          {{ connecting ? '连接中...' : connected ? '已连接，播放音频' : '连接 WiFi' }}
        </button>
        <p class="status">{{ connected ? '已连接到 wifi-遥遥领先，正在播放语音。' : '点击连接以模拟 WiFi 并触发“遥遥领先”' }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import catImg from '@/assets/images/cat.png'
import { playAudio, catAudio } from '@/utils/audio'

const connected = ref(false)
const connecting = ref(false)

async function handleConnect() {
  if (connecting.value) return

  connecting.value = true
  try {
    await playAudio(catAudio)
    connected.value = true
  } catch {
    connected.value = false
  } finally {
    connecting.value = false
  }
}
</script>

<style scoped>
.page {
  padding: 24px 0;
}

.card {
  background: rgba(15, 23, 42, 0.95);
  border: 1px solid rgba(148, 163, 184, 0.15);
  border-radius: 24px;
  padding: 24px;
  display: grid;
  gap: 18px;
  justify-items: center;
}

.cat-image {
  width: min(280px, 100%);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.32);
}

.info-box {
  width: 100%;
  max-width: 520px;
}

.field {
  display: grid;
  gap: 6px;
  margin-bottom: 14px;
}

.field label {
  color: #94a3b8;
  font-size: 0.95rem;
}

.field input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  background: #0f172a;
  color: #e2e8f0;
}

.action-button {
  width: 100%;
  padding: 12px 24px;
  border: none;
  border-radius: 999px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
}

.action-button:disabled {
  opacity: 0.65;
  cursor: default;
}

.status {
  margin-top: 12px;
  color: #94a3b8;
  text-align: center;
}
</style>
