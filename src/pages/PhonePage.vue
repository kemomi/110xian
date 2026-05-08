<template>
  <section class="page phone-page">
    <div class="card">
      <img class="device-image" :src="phoneImg" alt="手机" @click="handlePlay" />
      <h2>手机页面</h2>
      <p>点击手机图片即可播放“遥遥领先”语音。</p>
      <button class="action-button" @click="handlePlay" :disabled="playing">
        {{ playing ? '播放中...' : '播放语音' }}
      </button>
      <p class="status">{{ status }}</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import phoneImg from '@/assets/images/phone.png'
import { playAudio, phoneAudio } from '@/utils/audio'

const status = ref('点击手机播放“遥遥领先”')
const playing = ref(false)

async function handlePlay() {
  if (playing.value) return

  playing.value = true
  status.value = '播放中...'

  try {
    await playAudio(phoneAudio)
    status.value = '播放完成！'
  } catch (error) {
    status.value = '播放失败，请检查浏览器音量或允许声音播放。'
  } finally {
    playing.value = false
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
  padding: 28px 24px;
  text-align: center;
}

.device-image {
  width: min(260px, 100%);
  max-width: 100%;
  cursor: pointer;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.32);
  transition: transform 180ms ease;
}

.device-image:hover {
  transform: translateY(-4px);
}

.action-button {
  margin-top: 18px;
  padding: 12px 22px;
  border: none;
  border-radius: 999px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
  transition: transform 150ms ease;
}

.action-button:disabled {
  opacity: 0.65;
  cursor: default;
}

.action-button:hover:not(:disabled) {
  transform: translateY(-1px);
}

.status {
  margin-top: 14px;
  color: #94a3b8;
}
</style>
