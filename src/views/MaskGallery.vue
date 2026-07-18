<script setup lang="ts">
import { ref } from 'vue'
import godMaskImg from '../assets/god_mask.jpg'

interface MaskItem {
  id: number
  name: string
  role: string
  region: string
  description: string
  color: string
  features: string
}

const masks = ref<MaskItem[]>([
  {
    id: 0,
    name: '开山莽将',
    role: '开路先锋·驱逐邪祟',
    region: '贵州·德江',
    description: '在傩戏表演中，开山莽将通常第一个出场，肩负着“扫荡群魔、扫除不祥”的重要使命。他的面具造型夸张粗犷，黑红相间的色彩象征着其刚烈与勇猛。表演时，舞者动作大开大合，步伐沉稳有力，伴随着震耳欲聋的锣鼓声，将威慑天地、扫除瘟疫的原始力量展现得淋漓尽致，是古人对征服自然与战胜疾病的强烈渴望的具象化。',
    color: '#b83230',
    features: '双角·獠牙·火焰眉',
  },
  {
    id: 1,
    name: '判官',
    role: '阴司断案·赏善罚恶',
    region: '江西·南丰',
    description: '判官在民间信仰中扮演着极为重要的角色，其面具往往采用深沉的黑色底漆，辅以金银线条勾勒出威严的轮廓。额头常带有“王”字或月牙形纹饰，双目圆睁如炬，透出一种不怒自威的神态。在傩仪中，判官不仅负责审判幽冥鬼祟，更承担着为生者祈福、保境安民的责任。其舞蹈动作庄重肃穆，一举一动皆有严格的程式，令人望之生畏。',
    color: '#1a1a2e',
    features: '怒目·方脸·黑面',
  },
  {
    id: 2,
    name: '土地公',
    role: '一方守护·赐福纳祥',
    region: '安徽·池州',
    description: '土地公（又称福德正神）是傩戏中最贴近百姓生活的世俗化神灵。与那些威猛狞厉的面具不同，土地公面具呈现出典型的世俗老者形象：面庞圆润，笑容可掬，长须垂胸，充满了慈祥与和蔼。在表演中，土地公常以拄拐步入场，步态蹒跚却又带着几分滑稽，表演风格轻松幽默，不仅调和了傩戏原本紧张神秘的氛围，更寄托了乡民对风调雨顺、安居乐业的质朴期盼。',
    color: '#c8a44e',
    features: '慈眉·白须·笑面',
  },
  {
    id: 3,
    name: '小鬼',
    role: '差遣跑腿·诙谐逗趣',
    region: '湖南·新晃',
    description: '小鬼（又名伶俐鬼、判童等）虽在神仙体系中地位低微，却是傩戏舞台上的“搞笑担当”。其面具设计极尽夸张之能事，常常是五官扭曲、色彩斑斓，透出一种调皮捣蛋的灵气。表演时，小鬼不受严格程式的限制，舞步灵活跳跃，常穿插翻跟头、倒立等杂技动作，甚至会跳入人群中与观众互动。这种打破人神界限的狂欢性，正是早期傩祭中民间娱乐精神的生动体现。',
    color: '#4a7c6f',
    features: '青面·歪嘴·滑稽',
  },
  {
    id: 4,
    name: '关公',
    role: '忠义化身·镇宅驱邪',
    region: '贵州·安顺',
    description: '作为儒释道三教共尊的神灵，关公被安顺地戏等诸多傩戏流派吸收为重要的镇宅护法神。其面具严格遵循戏曲中的脸谱特征：“面如重枣，唇若涂脂，丹凤眼，卧蚕眉”，透出凛然正气与绝对的权威。关公的出场通常伴随着激昂的战鼓，舞者手舞青龙偃月刀，展现出一套套刚猛雄健的武术身段。民众相信，关帝的浩然正气足以震慑四方邪魅，保合家平安。',
    color: '#b83230',
    features: '赤面·长髯·凤目',
  },
  {
    id: 5,
    name: '和尚',
    role: '佛门弟子·劝善化俗',
    region: '贵州·石阡',
    description: '和尚面具的出现，生动地见证了本土巫傩文化与外来佛教信仰的融合。面具多呈现出圆润饱满的脸型，双耳垂肩，嘴角上扬，带有一种超然物外又悲悯世人的微笑。在剧情中，和尚往往扮演化解矛盾、点化愚顽的智者角色。其舞蹈动作平缓柔和，多以双手合十或敲击木鱼为基本姿态。这一形象不仅丰富了傩戏的角色图谱，也反映了中国民间信仰中“三教合一、万物皆可为我所用”的包容性。',
    color: '#e8e0d4',
    features: '圆脸·光头·笑面',
  },
])

const selectedMask = ref<MaskItem | null>(null)
const hoveredMask = ref<number | null>(null)

function goHome() {
  window.location.hash = '/home'
}

function selectMask(mask: MaskItem) {
  selectedMask.value = (selectedMask.value !== null && selectedMask.value.id === mask.id) ? null : mask
}

function getMaskSymbol(name: string): string {
  const map: Record<string, string> = {
    '开山莽将': '斧',
    '判官': '笔',
    '土地公': '福',
    '小鬼': '鬼',
    '关公': '义',
    '和尚': '善',
  }
  return map[name] || '面'
}
</script>

<template>
  <div class="masks-page">
    <!-- 环境 -->
    <div class="masks-ambient" />

    <!-- 标题 -->
    <header class="masks-header">
      <button class="back-btn nuo-btn" @click="goHome">返</button>
      <h1 class="masks-title nuo-title">千面傩神</h1>
      <p class="masks-subtitle nuo-subtitle">每一面，都是一位神灵的化身</p>
    </header>

    <!-- 面具网格 -->
    <div class="masks-grid">
      <div
        v-for="mask in masks"
        :key="mask.id"
        class="mask-card"
        :class="{
          hovered: hoveredMask === mask.id,
          selected: selectedMask !== null && selectedMask.id === mask.id,
        }"
        @mouseenter="hoveredMask = mask.id"
        @mouseleave="hoveredMask = null"
        @click="selectMask(mask)"
      >
        <!-- 面具图片 -->
        <div class="mask-img-wrap" :style="{ borderColor: mask.color + '40' }">
          <img :src="godMaskImg" :alt="mask.name" class="mask-img" />
          <div class="mask-glow-effect" :style="{ background: mask.color }" />
        </div>

        <!-- 面具信息 -->
        <h3 class="mask-name nuo-title">{{ mask.name }}</h3>
        <p class="mask-role">{{ mask.role }}</p>
        <p class="mask-region">{{ mask.region }}</p>
        <p class="mask-features">{{ mask.features }}</p>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <transition name="nuo-modal">
      <div v-if="selectedMask" class="modal-overlay" @click.self="selectedMask = null">
        <div class="modal-content" :style="{ borderTopColor: selectedMask.color }">
          <button class="modal-close" @click="selectedMask = null">✕</button>
          
          <div class="modal-header">
            <div class="modal-header-left">
              <img :src="godMaskImg" :alt="selectedMask.name" class="modal-img" />
            </div>
            <div class="modal-header-right">
              <h2 class="detail-name nuo-title" :style="{ color: selectedMask.color }">{{ selectedMask.name }}</h2>
              <p class="detail-role">{{ selectedMask.role }}</p>
            </div>
          </div>
          <div class="nuo-divider" />
          
          <div class="modal-body">
            <div class="modal-info-row">
              <span class="info-label">流派地域：</span>
              <span class="detail-region">{{ selectedMask.region }}</span>
            </div>
            <div class="modal-info-row">
              <span class="info-label">面具特征：</span>
              <div class="detail-features">
                <span class="feature-tag" v-for="f in selectedMask.features.split('·')" :key="f">{{ f }}</span>
              </div>
            </div>
            
            <h3 class="modal-section-title">神格与文化内涵</h3>
            <p class="detail-desc">{{ selectedMask.description }}</p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.masks-page {
  min-height: 100vh;
  padding: 40px 20px 80px;
  position: relative;
  overflow: hidden;
}

.masks-ambient {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 100%;
  background: radial-gradient(ellipse at center top, rgba(200, 164, 78, 0.03), transparent 50%);
  pointer-events: none;
}

.masks-header {
  text-align: center;
  margin-bottom: 50px;
  position: relative;
  z-index: 2;
  animation: fade-in-up 0.6s var(--nuo-ease);
}

.back-btn {
  position: absolute;
  left: 0;
  top: 0;
  padding: 8px 20px;
  font-size: 0.85rem;
}

.masks-title {
  font-size: 2.2rem;
  margin-bottom: 10px;
}

.masks-subtitle {
  font-size: 0.9rem;
  letter-spacing: 0.25em;
}

/* 面具网格 */
.masks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.mask-card {
  padding: 28px 20px;
  background: rgba(42, 42, 46, 0.3);
  border: 1px solid var(--nuo-ash);
  cursor: pointer;
  transition: all 0.5s var(--nuo-ease);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.mask-card::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--nuo-gold-30), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.mask-card:hover::after,
.mask-card.selected::after {
  opacity: 1;
}

.mask-card:hover {
  border-color: var(--nuo-gold);
  transform: translateY(-4px);
  box-shadow: 0 8px 25px var(--nuo-gold-10);
}

.mask-card.selected {
  border-color: var(--nuo-gold);
  background: var(--nuo-gold-10);
}

/* 面具图片 */
.mask-img-wrap {
  width: 100px;
  height: 120px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid;
  position: relative;
  background: rgba(10, 10, 15, 0.5);
  overflow: hidden;
}

.mask-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
  z-index: 1;
  transition: transform 0.4s var(--nuo-ease);
}

.mask-card:hover .mask-img {
  transform: scale(1.1);
}

.mask-glow-effect {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  opacity: 0;
  filter: blur(15px);
  transition: opacity 0.4s;
  pointer-events: none;
}

.mask-card:hover .mask-glow-effect {
  opacity: 0.15;
}

.mask-name {
  font-size: 1.15rem;
  margin-bottom: 6px;
}

.mask-role {
  font-size: 0.75rem;
  color: var(--nuo-patina);
  letter-spacing: 0.15em;
  margin-bottom: 8px;
}

.mask-region {
  font-size: 0.7rem;
  color: var(--nuo-bone);
  opacity: 0.5;
  margin-bottom: 8px;
}

.mask-features {
  font-size: 0.7rem;
  color: var(--nuo-gold);
  opacity: 0.6;
  letter-spacing: 0.1em;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(10, 10, 15, 0.85);
  backdrop-filter: blur(5px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-content {
  position: relative;
  width: 100%;
  max-width: 650px;
  background: #0f0e12;
  border: 1px solid var(--nuo-ash);
  border-top: 4px solid;
  padding: 40px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: 1px solid var(--nuo-ash);
  color: var(--nuo-bone);
  width: 36px;
  height: 36px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  border-color: var(--nuo-gold);
  color: var(--nuo-gold);
  background: rgba(216, 180, 90, 0.1);
}

.modal-header {
  margin-bottom: 20px;
  display: flex;
  gap: 20px;
  align-items: center;
}

.modal-header-left {
  flex-shrink: 0;
  width: 120px;
  height: 150px;
  border: 1px solid var(--nuo-ash);
  overflow: hidden;
  background: #151210;
}

.modal-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-header-right {
  flex: 1;
}

.detail-name {
  font-size: 2.2rem;
  margin-bottom: 8px;
  letter-spacing: 0.15em;
}

.detail-role {
  font-size: 0.95rem;
  color: var(--nuo-patina);
  letter-spacing: 0.2em;
}

.modal-body {
  margin-top: 25px;
}

.modal-info-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.info-label {
  width: 80px;
  font-size: 0.85rem;
  color: var(--nuo-bone);
  opacity: 0.6;
  letter-spacing: 0.1em;
}

.detail-region {
  font-size: 0.9rem;
  color: var(--nuo-gold);
  letter-spacing: 0.15em;
}

.detail-features {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.feature-tag {
  padding: 4px 14px;
  background: var(--nuo-gold-10);
  border: 1px solid var(--nuo-gold-30);
  color: var(--nuo-gold);
  font-size: 0.8rem;
  font-family: var(--font-title);
  letter-spacing: 0.1em;
}

.modal-section-title {
  font-family: var(--font-title);
  color: var(--nuo-gold);
  font-size: 1.1rem;
  margin: 30px 0 15px;
  padding-left: 10px;
  border-left: 2px solid var(--nuo-gold);
  letter-spacing: 0.1em;
}

.detail-desc {
  font-size: 0.95rem;
  line-height: 2;
  color: var(--nuo-bone);
  opacity: 0.85;
  text-align: justify;
}

/* 弹窗动画 */
.nuo-modal-enter-active,
.nuo-modal-leave-active {
  transition: opacity 0.4s ease;
}

.nuo-modal-enter-from,
.nuo-modal-leave-to {
  opacity: 0;
}

.nuo-modal-enter-active .modal-content {
  animation: modal-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes modal-pop {
  0% {
    opacity: 0;
    transform: scale(0.95) translateY(20px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* 响应式 */
@media (max-width: 600px) {
  .masks-title {
    font-size: 1.6rem;
  }

  .masks-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .mask-card {
    padding: 18px 12px;
  }

  .mask-img-wrap {
    width: 80px;
    height: 100px;
  }

  .modal-header {
    flex-direction: column;
    text-align: center;
  }

  .modal-header-left {
    width: 100px;
    height: 120px;
  }
}
</style>
