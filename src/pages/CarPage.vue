<template>
  <section class="page car-page">
    <div class="card">
      <div class="interactive-panel" @click="handlePlay">
        <img class="car-image" :src="carImg" alt="车" />
        <div class="overlay">
          <span>{{ running ? '车已启动，播放中...' : '点击车身播放语音' }}</span>
        </div>
      </div>

      <h2>车页面</h2>
      <p>点击车身触发动画并播放“遥遥领先”音频。</p>
      <button class="action-button" @click="handlePlay" :disabled="running">
        {{ running ? '正在行驶...' : '启动并播放' }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import carImg from '@/assets/images/car.png'
import { playAudio, carAudio } from '@/utils/audio'

const running = ref(false)

async function handlePlay() {
  if (running.value) return

  running.value = true
  try {
    await playAudio(carAudio)
  } catch {
    // ignore playback errors, keep UX responsive
  } finally {
    running.value = false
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
  text-align: center;
}

.interactive-panel {
  position: relative;
  display: inline-block;
  cursor: pointer;
  margin-bottom: 18px;
}

.car-image {
  width: min(320px, 100%);
  border-radius: 20px;
  transition: transform 260ms ease;
}

.interactive-panel:hover .car-image {
  transform: translateY(-6px);
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 18px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0) 0%, rgba(15, 23, 42, 0.88) 100%);
  color: #e2e8f0;
  border-radius: 20px;
  pointer-events: none;
}

.action-button {
  margin-top: 16px;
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
</style>
