import yaoyao1 from '@/assets/sounds/yaoyao1.mp3'
import yaoyao2 from '@/assets/sounds/yaoyao2.mp3'
import yaoyao3 from '@/assets/sounds/yaoyao3.mp3'
import yaoyao4 from '@/assets/sounds/yaoyao4.mp3'
import productAudio from '@/assets/sounds/遥遥领先-产品.mp3'

export const phoneAudio = yaoyao1
export const carAudio = yaoyao2
export const catAudio = yaoyao3
export const extraAudios = [yaoyao4, productAudio]

export async function playAudio(src) {
  const audio = new Audio(src)
  audio.loop = false
  audio.volume = 0.92

  return new Promise((resolve, reject) => {
    audio.addEventListener('ended', resolve, { once: true })
    audio.addEventListener('error', () => reject(new Error('音频播放失败')), { once: true })
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise.catch(reject)
    }
  })
}

export function playRandomAudio() {
  const candidates = [phoneAudio, carAudio, catAudio, ...extraAudios]
  const randomIndex = Math.floor(Math.random() * candidates.length)
  return playAudio(candidates[randomIndex])
}
