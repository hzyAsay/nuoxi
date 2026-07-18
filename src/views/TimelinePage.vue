<script setup lang="ts">
import { ref } from 'vue'

interface TimelineEra {
  id: number
  era: string
  period: string
  title: string
  description: string
  details: string[]
  flameIntensity: number
}

const eras = ref<TimelineEra[]>([
  {
    id: 0,
    era: '远古',
    period: '约前3000年',
    title: '巫觋初现',
    description: '原始巫术萌芽，巫觋以面具通神，驱疫逐鬼——傩的最初形态',
    details: [
      '远古先民恐惧自然，以巫觋为中介沟通天地',
      '最早的"傩"是集体驱逐疫鬼的仪式——驱傩',
      '兽皮蒙面，便是傩面具的雏形',
    ],
    flameIntensity: 0.3,
  },
  {
    id: 1,
    era: '商周',
    period: '前1600—前256年',
    title: '傩祭立制',
    description: '傩礼入周礼，方相氏执戈扬盾，率百隶而驱疫——傩成为国家礼制',
    details: [
      '《周礼》记"方相氏掌蒙熊皮……帅百隶而时傩，以索室驱疫"',
      '宫廷傩与民间傩分途并行',
      '傩面具由兽皮转向木雕，造型趋于程式化',
    ],
    flameIntensity: 0.5,
  },
  {
    id: 2,
    era: '汉唐',
    period: '前206—907年',
    title: '傩舞渐盛',
    description: '宫廷大傩规模空前，民间傩舞融入歌舞百戏——傩从祭祀走向表演',
    details: [
      '汉代宫廷大傩：方相氏率十二神兽、一百二十侲子',
      '唐代傩舞融入散乐百戏，娱人成分增加',
      '傩面具类型分化：神将、判官、小鬼、土地',
    ],
    flameIntensity: 0.75,
  },
  {
    id: 3,
    era: '宋元',
    period: '960—1368年',
    title: '傩戏成真',
    description: '傩舞吸收戏曲元素，角色、情节、唱念做打——傩正式成为"戏"',
    details: [
      '宋代"三教傩"融合佛、道、儒三教元素',
      '傩面具精细分化，地域风格开始形成',
      '元杂剧影响下，傩戏出现完整故事情节',
    ],
    flameIntensity: 1,
  },
  {
    id: 4,
    era: '当代',
    period: '2006年至今',
    title: '遗韵重生',
    description: '傩戏入选首批国家级非遗，古老仪式在当代寻找新的生命',
    details: [
      '2006年，傩戏列入首批国家级非物质文化遗产名录',
      '贵州地戏、江西傩舞、安徽池州傩各展风采',
      '数字化保护与文旅融合，傩戏走向世界',
    ],
    flameIntensity: 0.8,
  },
])

const expandedEra = ref<number | null>(null)

function goHome() {
  window.location.hash = '/home'
}

function toggleEra(id: number) {
  expandedEra.value = expandedEra.value === id ? null : id
}
</script>

<template>
  <div class="timeline-page">
    <!-- 环境光 -->
    <div class="timeline-ambient" />

    <!-- 标题 -->
    <header class="timeline-header">
      <button class="back-btn nuo-btn" @click="goHome">返</button>
      <h1 class="timeline-title nuo-title">傩源流变</h1>
      <p class="timeline-subtitle nuo-subtitle">篝火明灭间，千年傩影来</p>
    </header>

    <!-- 时间轴 -->
    <div class="timeline-container">
      <div class="timeline-track">
        <!-- 中轴线 -->
        <div class="axis-line" />

        <!-- 时代节点 -->
        <div
          v-for="era in eras"
          :key="era.id"
          class="timeline-node"
          :class="{ expanded: expandedEra === era.id }"
        >
          <!-- 篝火火焰 -->
          <div
            class="flame"
            :style="{ opacity: era.flameIntensity }"
            @click="toggleEra(era.id)"
          >
            <div class="flame-core" />
            <div class="flame-outer" />
          </div>

          <!-- 年代标签 -->
          <div class="node-era" @click="toggleEra(era.id)">
            <span class="era-name">{{ era.era }}</span>
            <span class="era-period">{{ era.period }}</span>
          </div>

          <!-- 内容卡片 -->
          <div class="node-content" :class="{ visible: expandedEra === era.id }">
            <h3 class="node-title nuo-title">{{ era.title }}</h3>
            <p class="node-desc">{{ era.description }}</p>
            <ul class="node-details">
              <li v-for="(detail, idx) in era.details" :key="idx">{{ detail }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-page {
  min-height: 100vh;
  padding: 40px 20px 80px;
  position: relative;
  overflow: hidden;
}

.timeline-ambient {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 100%;
  background: linear-gradient(180deg, rgba(200, 164, 78, 0.03), rgba(184, 50, 48, 0.02), transparent);
  pointer-events: none;
}

.timeline-header {
  text-align: center;
  margin-bottom: 60px;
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

.timeline-title {
  font-size: 2.2rem;
  margin-bottom: 10px;
}

.timeline-subtitle {
  font-size: 0.9rem;
  letter-spacing: 0.25em;
}

/* 时间轴容器 */
.timeline-container {
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.timeline-track {
  position: relative;
  padding-left: 60px;
}

.axis-line {
  position: absolute;
  left: 26px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--nuo-gold-30), var(--nuo-ash), var(--nuo-gold-30));
}

/* 节点 */
.timeline-node {
  position: relative;
  margin-bottom: 40px;
}

/* 篝火火焰 */
.flame {
  position: absolute;
  left: -44px;
  top: 0;
  width: 30px;
  height: 36px;
  cursor: pointer;
  transition: transform 0.4s var(--nuo-ease);
}

.flame:hover {
  transform: scale(1.3);
}

.timeline-node.expanded .flame {
  transform: scale(1.5);
}

.flame-core {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 20px;
  background: radial-gradient(ellipse at bottom, #c8a44e, #b83230, transparent);
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  animation: flicker 1.5s infinite;
}

.flame-outer {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 28px;
  background: radial-gradient(ellipse at bottom, rgba(200, 164, 78, 0.3), rgba(184, 50, 48, 0.15), transparent);
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  filter: blur(4px);
  animation: flicker 2s infinite 0.3s;
}

/* 年代标签 */
.node-era {
  display: inline-flex;
  flex-direction: column;
  cursor: pointer;
  margin-bottom: 12px;
  padding: 8px 16px;
  background: rgba(42, 42, 46, 0.5);
  border: 1px solid var(--nuo-ash);
  transition: all 0.4s var(--nuo-ease);
}

.node-era:hover {
  border-color: var(--nuo-gold);
  background: var(--nuo-gold-10);
}

.timeline-node.expanded .node-era {
  border-color: var(--nuo-gold);
  background: var(--nuo-gold-10);
}

.era-name {
  font-family: var(--font-title);
  color: var(--nuo-gold);
  font-size: 1.1rem;
  letter-spacing: 0.2em;
}

.era-period {
  font-size: 0.7rem;
  color: var(--nuo-patina);
  letter-spacing: 0.1em;
}

/* 内容卡片 */
.node-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.6s var(--nuo-ease), opacity 0.4s;
  opacity: 0;
  padding: 0 16px;
  background: rgba(42, 42, 46, 0.3);
  border: 1px solid transparent;
}

.node-content.visible {
  max-height: 400px;
  opacity: 1;
  padding: 24px 16px;
  border-color: var(--nuo-ash);
  margin-top: 8px;
}

.node-title {
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.node-desc {
  color: var(--nuo-bone);
  opacity: 0.85;
  line-height: 1.8;
  margin-bottom: 16px;
  font-size: 0.9rem;
}

.node-details {
  list-style: none;
  padding: 0;
}

.node-details li {
  position: relative;
  padding-left: 18px;
  margin-bottom: 8px;
  font-size: 0.82rem;
  color: var(--nuo-bone);
  opacity: 0.7;
  line-height: 1.7;
}

.node-details li::before {
  content: '◆';
  position: absolute;
  left: 0;
  color: var(--nuo-patina);
  font-size: 0.5rem;
  top: 6px;
}

/* 响应式 */
@media (max-width: 600px) {
  .timeline-title {
    font-size: 1.6rem;
  }

  .timeline-track {
    padding-left: 50px;
  }

  .axis-line {
    left: 20px;
  }

  .flame {
    left: -38px;
  }
}
</style>
