<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import bgImg from '../assets/bg.png'
// 移除了 nuo-mask.glb?url 的 import

const publicAsset = (file: string) => `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`

interface RitualStep {
  id: number
  name: string
  icon: string
  description: string
  clue: string // 新增：用于解谜的谶语线索
  completed: boolean
}

interface MaskPieceConfig {
  stepId: number
  clipPath: string
  offsetX: string
  offsetY: string
  rotate: string
  delay: string
}

// 原始、有序的仪式步骤
const originalSteps: RitualStep[] = [
  { id: 0, name: '净坛', icon: '敕', description: '清扫坛场，驱除邪秽', clue: '仪式之始，在于扫除污秽，净化坛场', completed: false },
  { id: 1, name: '请神', icon: '令', description: '焚香叩请，神灵降位', clue: '坛场既净，当焚香叩拜，恭请神灵', completed: false },
  { id: 2, name: '献供', icon: '罡', description: '敬献酒食，以享神明', clue: '神灵既至，需敬献酒食，以表诚心', completed: false },
  { id: 3, name: '颂咒', icon: '咒', description: '吟唱咒语，沟通天地', clue: '供奉已毕，吟唱法咒，方可通天彻地', completed: false },
  { id: 4, name: '开面', icon: '煞', description: '戴上面具，化身神灵', clue: '万事具备，戴上傩面，化身神灵以驱疫', completed: false },
]

const maskPieces: MaskPieceConfig[] = [
  { stepId: 0, clipPath: 'polygon(24% 0%, 76% 0%, 69% 26%, 50% 34%, 31% 26%)', offsetX: '0px', offsetY: '-150px', rotate: '-10deg', delay: '0s' },
  { stepId: 1, clipPath: 'polygon(12% 24%, 34% 18%, 47% 44%, 36% 76%, 14% 64%, 8% 42%)', offsetX: '-130px', offsetY: '-35px', rotate: '-16deg', delay: '0.12s' },
  { stepId: 2, clipPath: 'polygon(38% 28%, 62% 28%, 56% 68%, 50% 92%, 44% 68%)', offsetX: '0px', offsetY: '145px', rotate: '8deg', delay: '0.24s' },
  { stepId: 3, clipPath: 'polygon(66% 18%, 88% 24%, 92% 42%, 86% 64%, 64% 76%, 53% 44%)', offsetX: '135px', offsetY: '-28px', rotate: '18deg', delay: '0.36s' },
  { stepId: 4, clipPath: 'polygon(26% 62%, 74% 62%, 86% 100%, 14% 100%)', offsetX: '0px', offsetY: '165px', rotate: '-6deg', delay: '0.48s' },
]

// 用于渲染的、被打乱顺序的步骤
const steps = ref<RitualStep[]>([])

const completedStepIds = computed(() => new Set(steps.value.filter((step) => step.completed).map((step) => step.id)))
const assembledMaskPieceCount = computed(() => completedStepIds.value.size)

function getStepById(stepId: number) {
  return steps.value.find((step) => step.id === stepId)
}

function isMaskPieceAssembled(stepId: number) {
  return completedStepIds.value.has(stepId)
}

function maskPieceSvgPoints(clipPath: string) {
  const body = clipPath.replace(/^polygon\(/, '').replace(/\)$/, '')
  return body
    .split(',')
    .map((point) => {
      const [x, y] = point.trim().split(/\s+/)
      const px = Number.parseFloat(x) * 5.0
      const py = Number.parseFloat(y) * 5.0
      return `${px},${py}`
    })
    .join(' ')
}

const maskRevealClipPath = computed(() => {
  if (maskAwake.value || assembledMaskPieceCount.value === 0) {
    return 'none'
  }
  return 'url(#mask-shards-clip)'
})

// 始终从原始、有序的步骤中计算下一个目标
const nextStepId = computed(() => {
  const nextOriginalStep = originalSteps.find((step) => !getStepById(step.id)?.completed)
  return nextOriginalStep ? nextOriginalStep.id : -1
})

const nextStep = computed(() => originalSteps.find((step) => step.id === nextStepId.value) ?? null)

const currentClue = computed(() => {
  if (allCompleted.value) return '神灵已醒，道场已开'
  const nextOriginalStep = nextStep.value
  return nextOriginalStep?.clue || ''
})

const currentInstruction = computed(() => {
  if (allCompleted.value) return '五步已成，神门已启'
  if (!nextStep.value) return ''

  return `仪轨次序：${nextStep.value.name}`
})

const currentStep = ref(-1)
const isEntering = ref(false)
const maskAwake = ref(false)
const activeDesc = ref('')

// 文化碎片数据
const fragments = ref([
  { id: 1, text: '“击鼓呼噪，以索室中，谓之逐疫。” ——《后汉书》', x: 15, y: 30, vx: 0.04, vy: 0.02, found: false, hiding: false },
  { id: 2, text: '“乡人傩，一国皆若狂。” ——《论语》', x: 85, y: 25, vx: -0.03, vy: 0.05, found: false, hiding: false },
  { id: 3, text: '“佩赤罽，执长戈，以除不祥。” ——《梦溪笔谈》', x: 20, y: 75, vx: 0.05, vy: -0.03, found: false, hiding: false },
  { id: 4, text: '“巫以傩，祓除百病。” ——《风俗通义》', x: 80, y: 70, vx: -0.02, vy: -0.04, found: false, hiding: false },
  { id: 5, text: '“先儒重之，以为驱疫。” ——《通典》', x: 45, y: 15, vx: 0.03, vy: -0.02, found: false, hiding: false },
  { id: 6, text: '“傩，所以逐衰去恶。” ——《汉书》', x: 55, y: 85, vx: -0.04, vy: 0.03, found: false, hiding: false },
  { id: 7, text: '“男为傩翁，女为傩母。” ——《太平御览》', x: 10, y: 50, vx: 0.02, vy: 0.04, found: false, hiding: false },
  { id: 8, text: '“面具狰狞，而神明可敬。” ——《傩戏考》', x: 90, y: 50, vx: -0.05, vy: -0.01, found: false, hiding: false }
])

function animateFragments() {
  fragments.value.forEach(frag => {
    // 不再根据 found 停止运动，小火球永远在移动
    // 增加随机扰动模拟萤火虫，大幅降低扰动幅度
    frag.vx += (Math.random() - 0.5) * 0.003
    frag.vy += (Math.random() - 0.5) * 0.003

    // 限制最大速度，让移动变得极其缓慢、悠闲
    const maxV = 0.02
    frag.vx = Math.max(Math.min(frag.vx, maxV), -maxV)
    frag.vy = Math.max(Math.min(frag.vy, maxV), -maxV)

    frag.x += frag.vx
    frag.y += frag.vy

    // 边界反弹 (留出一点边距防止跑到屏幕外)
    if (frag.x <= 5 || frag.x >= 95) frag.vx *= -1
    if (frag.y <= 5 || frag.y >= 95) frag.vy *= -1
    
    frag.x = Math.max(5, Math.min(frag.x, 95))
    frag.y = Math.max(5, Math.min(frag.y, 95))
  })
}

function collectFragment(fragment: any) {
  // 当火球未被发现，或者文字已经消失后再次可以被触发
  if (!fragment.found || fragment.hiding) {
    fragment.found = true
    fragment.hiding = false // 重置隐藏状态，让文字再次显示
    
    // 4秒后触发消失动画
    setTimeout(() => {
      fragment.hiding = true
    }, 4000)
  }
}

// 视差鼠标位置
const mouseX = ref(0)
const mouseY = ref(0)
// 用于探照灯的真实像素坐标
const realMouseX = ref(0)
const realMouseY = ref(0)

// 随机签语
const qianyuList = [
  '傩神赐福：诸邪退散，百无禁忌',
  '五方灵力已聚，宜勇往直前',
  '千面化身，见心明性',
  '傩鼓震天，驱魔逐疫',
  '神明庇佑：岁岁平安，福寿绵长'
]
const currentQianyu = ref('')
const isTransitioning = ref(false)

// 背景音乐与音效
let progressAudio: HTMLAudioElement | null = null
let drumAudio: HTMLAudioElement | null = null
let audioContext: AudioContext | null = null
let progressOscillator: OscillatorNode | null = null
let progressGain: GainNode | null = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtor) return null

  if (!audioContext) {
    audioContext = new AudioCtor()
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {})
  }

  return audioContext
}

function createAudio(path: string, volume: number) {
  const audio = new Audio(path)
  audio.volume = volume
  audio.preload = 'auto'
  audio.load()
  return audio
}

function stopProgressFallback() {
  if (progressOscillator) {
    progressOscillator.stop()
    progressOscillator.disconnect()
    progressOscillator = null
  }
  if (progressGain) {
    progressGain.disconnect()
    progressGain = null
  }
}

function playProgressFallback() {
  stopProgressFallback()

  const ctx = getAudioContext()
  if (!ctx) return

  progressOscillator = ctx.createOscillator()
  progressGain = ctx.createGain()

  progressOscillator.type = 'triangle'
  progressOscillator.frequency.setValueAtTime(180, ctx.currentTime)
  progressOscillator.frequency.linearRampToValueAtTime(260, ctx.currentTime + 1)

  progressGain.gain.setValueAtTime(0.0001, ctx.currentTime)
  progressGain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.12)

  progressOscillator.connect(progressGain)
  progressGain.connect(ctx.destination)
  progressOscillator.start()
}

function stopProgressSound() {
  if (progressAudio) {
    progressAudio.pause()
    progressAudio.currentTime = 0
  }
  stopProgressFallback()
}

function playProgressSound() {
  const ctx = getAudioContext()
  if (ctx?.state === 'suspended') {
    ctx.resume().catch(() => {})
  }

  if (!progressAudio) {
    playProgressFallback()
    return
  }

  progressAudio.currentTime = 0
  progressAudio.play().then(() => {
    stopProgressFallback()
  }).catch(() => {
    playProgressFallback()
  })
}

function playDrumFallback() {
  const ctx = getAudioContext()
  if (!ctx) return

  const oscillator = ctx.createOscillator()
  const gainNode = ctx.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(ctx.destination)

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(150, ctx.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.12)
  oscillator.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6)

  gainNode.gain.setValueAtTime(0.001, ctx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 0.02)
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6)

  oscillator.start(ctx.currentTime)
  oscillator.stop(ctx.currentTime + 0.6)
}

// 咒文、印章与粒子数据
const runeChars = ['敕', '令', '罡', '煞', '唵', '嘛', '呢', '叭', '咪', '吽', '✦', '✧']
const runeParticles = Array.from({ length: 40 }).map((_, i) => ({
  id: i,
  char: runeChars[Math.floor(Math.random() * runeChars.length)],
  left: `${Math.random() * 100}%`,
  bottom: `${-10 - Math.random() * 20}%`,
  delay: `${Math.random() * 15}s`,
  duration: `${15 + Math.random() * 20}s`,
  size: `${8 + Math.random() * 12}px`,
  opacity: 0.1 + Math.random() * 0.3
}))

const stampData = [
  { text: ['道', '经', '师', '宝'] },
  { text: ['天', '师', '宝', '印'] },
  { text: ['驱', '邪', '院', '印'] },
  { text: ['镇', '煞', '符', '印'] },
  { text: ['北', '极', '驱', '邪'] }
]

function onMouseMove(e: MouseEvent) {
  const { innerWidth, innerHeight } = window
  mouseX.value = (e.clientX / innerWidth - 0.5) * 2
  mouseY.value = (e.clientY / innerHeight - 0.5) * 2
  realMouseX.value = e.clientX
  realMouseY.value = e.clientY
}

// 时辰计算
const shichenData = [
  { name: '子时', desc: '阴极生阳，宜请神', range: [23, 0] },
  { name: '丑时', desc: '鸡鸣阴息，万物藏', range: [1, 2] },
  { name: '寅时', desc: '平旦气清，宜祭祀', range: [3, 4] },
  { name: '卯时', desc: '日出破晓，神灵觉', range: [5, 6] },
  { name: '辰时', desc: '食时阳升，诸邪退', range: [7, 8] },
  { name: '巳时', desc: '隅中生瑞，宜祈福', range: [9, 10] },
  { name: '午时', desc: '日中阳极，诸煞伏', range: [11, 12] },
  { name: '未时', desc: '日昳阳明，宜驱疫', range: [13, 14] },
  { name: '申时', desc: '晡时阴生，百鬼行', range: [15, 16] },
  { name: '酉时', desc: '日入逢昏，宜安神', range: [17, 18] },
  { name: '戌时', desc: '黄昏阴盛，勿妄语', range: [19, 20] },
  { name: '亥时', desc: '人定夜深，道场开', range: [21, 22] }
]

const currentShichen = ref({ name: '', desc: '' })

function updateShichen() {
  const hour = new Date().getHours()
  const shichen = shichenData.find(s => {
    if (s.name === '子时') return hour === 23 || hour === 0
    return hour >= s.range[0] && hour <= s.range[1]
  })
  if (shichen) {
    currentShichen.value = shichen
  }
}

// Three.js 变量
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let renderer: THREE.WebGLRenderer | null = null
let model: THREE.Group | null = null
let animationId: number | null = null
let maskContainerRef = ref<HTMLElement | null>(null)

// 五步仪式专用灯光
let stepLights: {
  purify: THREE.PointLight
  invite: THREE.PointLight
  offer: THREE.DirectionalLight
  chant: THREE.PointLight
  awaken: THREE.PointLight
} | null = null

const allCompleted = computed(() => steps.value.every((s) => s.completed))

/** 法阵五芒星 — 5 个节点的角度（正五边形分布） */
const pentagramAngles = [-90, -18, 54, 126, 198]

function nodePos(i: number): { x: number; y: number } {
  const rad = pentagramAngles[i] * Math.PI / 180
  const cx = 250, cy = 250, r = 200
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function pentagramLine(i: number): { x1: number; y1: number; x2: number; y2: number } {
  const a = nodePos(i), b = nodePos((i + 1) % 5)
  return { x1: a.x, y1: a.y, x2: b.x, y2: b.y }
}

// 计算五芒星内部连线 (星形: 0->2->4->1->3->0)
function starPolygonPoints(): string {
  const order = [0, 2, 4, 1, 3]
  return order.map(i => `${nodePos(i).x},${nodePos(i).y}`).join(' ')
}

// 计算外圈多边形 (五边形: 0->1->2->3->4)
function pentagonPoints(): string {
  return [0, 1, 2, 3, 4].map(i => `${nodePos(i).x},${nodePos(i).y}`).join(' ')
}

function initThreeJS() {
  const container = maskContainerRef.value
  if (!container) return

  scene = new THREE.Scene()

  camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 1000)
  camera.position.z = 3.0
  camera.position.y = 0

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  container.appendChild(renderer.domElement)

  // === 基础氛围灯 ===
  scene.add(new THREE.AmbientLight(0x1a1208, 0.5))

  const baseFront = new THREE.DirectionalLight(0x332210, 0.6)
  baseFront.position.set(0, 0.5, 4)
  scene.add(baseFront)

  const baseBack = new THREE.DirectionalLight(0x221808, 0.25)
  baseBack.position.set(0, 0, -3)
  scene.add(baseBack)

  // === 五步仪式专用灯 ===
  stepLights = {
    purify: new THREE.PointLight(0xc8a44e, 0, 8),
    invite: new THREE.PointLight(0xffd700, 0, 4),
    offer: new THREE.DirectionalLight(0xe8c070, 0),
    chant: new THREE.PointLight(0xcc6622, 0, 4),
    awaken: new THREE.PointLight(0xfff0c0, 0, 4),
  }

  stepLights.purify.position.set(0, 0, 2)
  stepLights.invite.position.set(0, 0.6, 2.5)
  stepLights.offer.position.set(0, 0, 3)
  stepLights.chant.position.set(0, -0.9, 2)
  stepLights.awaken.position.set(0, 1.1, 2.5)

  for (const key of Object.keys(stepLights) as Array<keyof typeof stepLights>) {
    scene!.add(stepLights[key])
  }

  // 本地离线构建会在 globalThis 上注入 data URL，避免 file:// 下再发起 .glb 请求
  const embeddedGlbUrl = (globalThis as typeof globalThis & {
    __NUO_MASK_GLB_DATA_URL__?: string
  }).__NUO_MASK_GLB_DATA_URL__

  // 加载 GLB 模型
  const loader = new GLTFLoader()
  let initialModelY = 0

  const applyModel = (nextModel: THREE.Group) => {
    model = nextModel
    const box = new THREE.Box3().setFromObject(model)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    const scale = maxDim > 0 ? 2.0 / maxDim : 1
    model.scale.setScalar(scale)
    model.position.sub(center.multiplyScalar(scale))
    initialModelY = model.position.y
    model.rotation.y = 0
    model.rotation.x = 0
    scene!.add(model)
  }

  loader.load(
    embeddedGlbUrl || publicAsset('nuo-mask.glb'),
    (gltf) => {
      applyModel(gltf.scene)
    },
    undefined,
    (error) => console.error('GLB 模型加载失败:', error)
  )

  let time = 0
  let awakeStartTime = 0

  function animate() {
    animationId = requestAnimationFrame(animate)
    time += 0.016

    // 视差效果与目光注视 (Eye-tracking)
    if (model) {
      if (maskAwake.value && !isEntering.value) {
          if (awakeStartTime === 0) awakeStartTime = time
          // 计算苏醒以来的进度，从 0 到 1 (抖动持续 3 秒)
          const progress = Math.min((time - awakeStartTime) / 3.0, 1.0)
          
          // 使用六次方缓动曲线：让前期的积蓄期极度拉长，只有最后半秒才明显爆发
          const easeInHex = Math.pow(progress, 6)
          
      // 抖动频率随时间逐渐加快 (起步极慢，从 0.5 增加到 12.5，减慢一半)
      const freq = 0.5 + progress * 12.0
      
      // 基础随机抖动幅度，整体幅度进一步收敛
      const shakeIntensity = 0.06 * easeInHex
          // 规律性抽搐幅度
          const twitchX = Math.sin(time * freq) * 0.02 * easeInHex
          const twitchY = Math.cos(time * freq * 1.2) * 0.02 * easeInHex

          // 综合位移
          model.position.x = (Math.random() - 0.5) * shakeIntensity + twitchX
          model.position.y = initialModelY + (Math.random() - 0.5) * shakeIntensity + twitchY
          model.position.z = (Math.random() - 0.5) * shakeIntensity

          // 逐渐正对用户：极其平缓的过渡
          const targetRotationX = -mouseY.value * 0.3 * (1 - Math.pow(progress, 2))
          const targetRotationY = mouseX.value * 0.4 * (1 - Math.pow(progress, 2))
          
          model.rotation.y += (targetRotationY - model.rotation.y) * 0.03 + (Math.random() - 0.5) * 0.08 * easeInHex
          model.rotation.x += (targetRotationX - model.rotation.x) * 0.03 + (Math.random() - 0.5) * 0.08 * easeInHex
          model.rotation.z = (Math.random() - 0.5) * 0.05 * easeInHex + Math.sin(time * freq * 0.8) * 0.02 * easeInHex
        } else if (isEntering.value) {
        awakeStartTime = 0
        // 神魂归位后，停止剧烈晃动，直视用户并伴随呼吸感
        model.position.x = 0
        model.position.y = initialModelY + Math.sin(time * 1.5) * 0.02
        model.position.z = 0
        model.rotation.y += (0 - model.rotation.y) * 0.1
        model.rotation.x += (0 - model.rotation.x) * 0.1
        model.rotation.z += (0 - model.rotation.z) * 0.1
      } else {
        awakeStartTime = 0
        // 基础呼吸感 (上下微浮动)，保留初始 Y 轴居中位置
        model.position.y = initialModelY + Math.sin(time * 1.5) * 0.02
        model.position.x = 0
        model.position.z = 0
        model.rotation.z = 0

        // 目光注视: 让面具转向鼠标位置
        const targetRotationX = -mouseY.value * 0.3
        const targetRotationY = mouseX.value * 0.4
        
        model.rotation.y += (targetRotationY - model.rotation.y) * 0.05
        model.rotation.x += (targetRotationX - model.rotation.x) * 0.05
      }
    }

    if (stepLights) {
      if (steps.value[0].completed && stepLights.purify.intensity > 0) {
        stepLights.purify.intensity = 1.0 + Math.sin(time * 3) * 0.2
      }
      if (steps.value[1].completed && stepLights.invite.intensity > 0) {
        stepLights.invite.intensity = 1.2 + Math.sin(time * 5) * 0.3
      }
      if (steps.value[2].completed && stepLights.offer.intensity > 0) {
        stepLights.offer.intensity = 0.8 + Math.sin(time * 4) * 0.15
      }
      if (steps.value[3].completed && stepLights.chant.intensity > 0) {
        stepLights.chant.intensity = 1.0 + Math.sin(time * 8) * 0.4
      }
      if (maskAwake.value && stepLights.awaken.intensity > 0) {
        stepLights.awaken.intensity = 2.0 + Math.sin(time * 2) * 0.5
      }
    }
    
    // 动态更新漂浮的火光碎片
    animateFragments()

    if (renderer && scene && camera) renderer.render(scene, camera)
  }
  animate()

  function onResize() {
    if (!container || !camera || !renderer) return
    camera.aspect = container.clientWidth / container.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(container.clientWidth, container.clientHeight)
  }
  window.addEventListener('resize', onResize)
}

// 节点长按蓄力相关
const pressingNodeId = ref(-1)
let pressTimer: number | null = null

const errorNodeId = ref(-1)
const errorMessage = ref('')
const isShaking = ref(false)
const snappingPiece = ref(false)

// 面具碎片化遮罩计算 (CSS clip-path)
// 我们不再在 JS 中计算 clip-path 字符串，而是完全依赖 SVG 的 <clipPath>
// 因为 SVG clipPath 支持多个 polygon 的自动并集
const maskClipPath = computed(() => {
  return 'none'
})

// 节点对应的五行颜色：0青(东) 1赤(南) 2黄(中) 3白(西) 4黑(北)
const nodeColors = ['#4a7c59', '#b83230', '#c8a44e', '#e8e8e8', '#5a6278']

function triggerError(id: number) {
  errorNodeId.value = id
  const targetStep = nextStep.value
  errorMessage.value = targetStep
    ? `还没轮到这一步。请先${targetStep.name}：${targetStep.description}`
    : '方位不对，神灵未应'
  setTimeout(() => {
    errorNodeId.value = -1
    errorMessage.value = ''
  }, 1500)
}

function startPress(id: number) {
  const targetStep = getStepById(id)
  if (!targetStep) return

  if (id !== nextStepId.value) {
    if (!targetStep.completed) {
      triggerError(id)
    }
    return
  }
  if (targetStep.completed) return
  pressingNodeId.value = id
  
  // 播放进度条蓄力音效
  playProgressSound()
  
  // 使用 setTimeout 替代 setInterval 避免 Vue 每 10ms 重新渲染导致卡顿
  pressTimer = window.setTimeout(() => {
    endPress(true)
  }, 1000)
}

function stopPress() {
  if (pressingNodeId.value === -1) return
  
  // 中断长按时，停止播放进度条音效
  stopProgressSound()
  
  endPress(false)
}

function endPress(completed: boolean) {
  if (pressTimer) {
    clearTimeout(pressTimer)
    pressTimer = null
  }

  stopProgressSound()
  
  if (completed && pressingNodeId.value !== -1) {
    completeStep(pressingNodeId.value)
  }
  
  pressingNodeId.value = -1
}

function completeStep(id: number) {
  const targetStep = getStepById(id)
  if (!targetStep) return

  if (id !== nextStepId.value) return // 强制按顺序点亮
  if (targetStep.completed) return
  
  targetStep.completed = true
  currentStep.value = id
  activeDesc.value = targetStep.description

  // 成功微震动反馈
  isShaking.value = true
  setTimeout(() => { isShaking.value = false }, 300)
  
  // 拼图震动反馈
  snappingPiece.value = true
  setTimeout(() => { snappingPiece.value = false }, 500)
  
  // 发出低沉锣声/木鱼声
  playDrum()

  if (!stepLights) return

  // 强化不同步骤的灯光效果
  switch (id) {
    case 0: 
      stepLights.purify.intensity = 1.0; 
      stepLights.purify.color.setHex(0xc8a44e);
      break
    case 1: 
      stepLights.invite.intensity = 1.2; 
      stepLights.invite.color.setHex(0xffaa00);
      break
    case 2: 
      stepLights.offer.intensity = 0.8; 
      stepLights.offer.color.setHex(0xe8c070);
      break
    case 3: 
      stepLights.chant.intensity = 1.0; 
      stepLights.chant.color.setHex(0xff3300);
      break
    case 4: 
      stepLights.awaken.intensity = 1.4; 
      stepLights.awaken.color.setHex(0xffffff);
      break
  }

  if (allCompleted.value) {
    setTimeout(() => {
      maskAwake.value = true
      currentQianyu.value = qianyuList[Math.floor(Math.random() * qianyuList.length)]
      if (stepLights) {
        stepLights.purify.intensity = 2.0
        stepLights.invite.intensity = 2.5
        stepLights.offer.intensity = 1.8
        stepLights.chant.intensity = 2.0
        stepLights.awaken.intensity = 3.0
      }
      
      // 等待面具抖动 3 秒后，再显示进入文本（神魂归位弹窗）
      setTimeout(() => {
        isEntering.value = true
        
        // 自动跳转到主页（自动触发入境）
        setTimeout(() => {
          enterSite()
        }, 120000) // 2分钟
      }, 3000)
      
    }, 600)
  }
}

function playDrum() {
  stopProgressSound()

  if (drumAudio) {
    drumAudio.pause()
    drumAudio.currentTime = 0
    drumAudio.play().catch(() => {
      playDrumFallback()
    })
    setTimeout(() => {
      if (drumAudio) {
        drumAudio.pause()
      }
    }, 1000) // 1秒后暂停
  } else {
    playDrumFallback()
  }
}

function enterSite() {
  isTransitioning.value = true
  // 延迟跳转，等待转场动画（黑屏/焚烧特效）
  setTimeout(() => {
    window.location.hash = '/home'
  }, 1200)
}

onMounted(() => {
  // 初始化进度条音效
  progressAudio = createAudio(publicAsset('progress.mp3'), 0.8)
  
  // 初始化完成时的咚声
  drumAudio = createAudio(publicAsset('drum.mp3'), 1.0)

  // 克隆并打乱仪式步骤，实现符文乱序
  const shuffled = [...originalSteps].sort(() => Math.random() - 0.5)
  steps.value = JSON.parse(JSON.stringify(shuffled)) // 深拷贝以重置 completed 状态

  document.body.style.overflow = 'hidden'
  window.addEventListener('mousemove', onMouseMove)
  initThreeJS()
  updateShichen()
  // 每分钟更新一次时辰
  setInterval(updateShichen, 60000)
})

onUnmounted(() => {
  stopProgressSound()
  if (progressAudio) {
    progressAudio = null
  }
  if (drumAudio) {
    drumAudio.pause()
    drumAudio = null
  }
  if (audioContext) {
    audioContext.close().catch(() => {})
    audioContext = null
  }
  window.removeEventListener('mousemove', onMouseMove)
  if (animationId !== null) cancelAnimationFrame(animationId)
  if (renderer) renderer.dispose()
})
</script>

<template>
  <div class="ritual-page" :style="{ backgroundImage: `url(${bgImg})` }">
    <!-- 四角朱砂手印 -->
    <div class="handprint handprint-tl"></div>
    <div class="handprint handprint-tr"></div>
    <div class="handprint handprint-bl"></div>
    <div class="handprint handprint-br"></div>

    <!-- 动态符箓挂饰 -->
    <div class="talisman talisman-left" :style="{ transform: `rotate(${mouseX * -5 - 3}deg) translateY(${mouseY * 10}px)` }">
      <!-- 顶部云头 -->
      <div class="talisman-top"></div>
      <!-- 云篆变体 -->
      <div class="talisman-cloud-rune">靈</div>
      <div class="talisman-text talisman-text-large">敕</div>
      <div class="talisman-text-columns">
        <div class="talisman-text">驱邪缚魅</div>
        <div class="talisman-text" style="margin-top: 20px;">保命护身</div>
      </div>
      <div class="talisman-seal">道经<br/>师宝</div>
      <div class="talisman-bottom-runes">罡</div>
    </div>
    <div class="talisman talisman-right" :style="{ transform: `rotate(${mouseX * 5 + 4}deg) translateY(${mouseY * 10}px)` }">
      <!-- 顶部云头 -->
      <div class="talisman-top"></div>
      <!-- 云篆变体 -->
      <div class="talisman-cloud-rune">龘</div>
      <div class="talisman-text talisman-text-large">唵</div>
      <div class="talisman-text-columns">
        <div class="talisman-text">万鬼灭踪</div>
        <div class="talisman-text" style="margin-top: 20px;">急急如律令</div>
      </div>
      <div class="talisman-seal" style="top: 60%;">太上<br/>老君</div>
      <div class="talisman-bottom-runes">杀</div>
    </div>

    <!-- 实时时辰显示 -->
    <div class="shichen-container">
      <div class="shichen-name">{{ currentShichen.name }}</div>
      <div class="shichen-desc">{{ currentShichen.desc }}</div>
    </div>

    <!-- 隐藏的文化碎片 (鬼火符文) -->
    <div class="fragments-container">
      <div v-for="frag in fragments" :key="frag.id"
           class="culture-fragment"
           :class="{ found: frag.found, hiding: frag.hiding }"
           :style="{ left: `${frag.x}%`, top: `${frag.y}%` }"
           @mouseenter="collectFragment(frag)">
        <div class="fragment-spark">
          <span class="spark-rune">炁</span>
        </div>
        <div class="fragment-text">{{ frag.text }}</div>
      </div>
    </div>

    <!-- 符文碎片与灵光粒子 -->
    <div class="rune-particles-container">
      <div v-for="rp in runeParticles" :key="'rp-'+rp.id" class="rune-particle" :style="{
        left: rp.left,
        bottom: rp.bottom,
        animationDelay: rp.delay,
        animationDuration: rp.duration,
        fontSize: rp.size,
        '--target-opacity': rp.opacity
      }">
        {{ rp.char }}
      </div>
    </div>

    <!-- 烟雾粒子 -->
    <div class="smoke-container">
      <div v-for="i in 15" :key="i" class="smoke-particle" :style="{
        left: `${5 + Math.random() * 90}%`,
        animationDelay: `${Math.random() * 8}s`,
        animationDuration: `${6 + Math.random() * 6}s`,
        opacity: steps[0]?.completed ? (0.1 + Math.random() * 0.15) : 0.02,
        transform: `scale(${0.8 + Math.random() * 1.5})`
      }" />
    </div>

    <!-- 底部灰烬与火星 -->
    <div class="ashes-container" v-if="currentStep >= 1">
      <div v-for="i in 20" :key="'ash-'+i" class="ash-particle" :style="{
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 20}px`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${2 + Math.random() * 3}s`
      }" />
    </div>

    <!-- 环境烛光 -->
    <div class="ambient-light" :class="{ active: allCompleted }" />

    <!-- 全局压暗遮罩（长按时触发） -->
    <div class="press-darken-overlay" :class="{ active: pressingNodeId !== -1 }"></div>

    <div class="ritual-body" :class="{ 'screen-shake': isShaking }" style="transform: translateY(0.5cm);">

      <!-- 标题 -->
      <header class="ritual-header" style="margin-top: calc(15px + 0.3cm);">
        <img src="../assets/title-calligraphy.png" alt="请神开坛" class="ritual-title-img scale-125 drop-shadow-[0_0_15px_rgba(255,236,179,0.5)]" style="position: relative; z-index: 10;" />
        <div class="incantation-frame mt-8" style="position: relative; z-index: 10;">
          <div class="inc-border inc-top">唵嘛呢叭咪吽敕令罡煞唵嘛呢叭咪吽敕令罡煞唵嘛呢叭咪吽敕令罡煞</div>
          <div class="inc-border inc-bottom">煞罡令敕吽咪叭呢嘛唵煞罡令敕吽咪叭呢嘛唵煞罡令敕吽咪叭呢嘛唵</div>
          <div class="inc-border inc-left">唵<br>嘛<br>呢<br>叭<br>咪<br>吽<br>敕<br>令<br>罡<br>煞</div>
          <div class="inc-border inc-right">唵<br>嘛<br>呢<br>叭<br>咪<br>吽<br>敕<br>令<br>罡<br>煞</div>
          <div class="ritual-subtitle-wrapper" style="position: relative;">
            <span class="ornament left text-[#ffecb3]">&#9734;</span>
            <p class="ritual-desc font-title text-[14px] text-[#ffecb3] tracking-[0.2em]" :class="{ error: errorMessage }">{{ errorMessage || currentClue }}</p>
            <span class="ornament right text-[#ffecb3]">&#9734;</span>
            
            <!-- 指向谶语的新手提示 -->
            <div v-if="assembledMaskPieceCount === 0" class="clue-hint-container">
              <svg class="bounce-arrow-left" viewBox="0 0 24 24" width="28" height="28">
                <path d="M20 12L4 12M4 12L10 6M4 12L10 18" stroke="#ffaa00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              </svg>
              <p class="clue-hint-text">根据此处谶语<br>长按对应法阵节点</p>
            </div>
          </div>
          <p class="ritual-instruction">{{ currentInstruction }}</p>
        </div>
      </header>

      <!-- ===== 面具 + 法阵 圆形区域 ===== -->
      <div class="ritual-altar">
        <!-- 中心面具 -->
        <div class="mask-center" :class="{ awake: maskAwake, snapping: snappingPiece, assembled: allCompleted }" style="pointer-events: none; z-index: 10;">
          <div
            class="mask-three-layer"
            :class="{ revealed: assembledMaskPieceCount > 0 || maskAwake }"
            :style="{ clipPath: maskRevealClipPath }"
            ref="maskContainerRef"
          ></div>
          <div class="mask-assembly" :class="{ done: maskAwake }">
            <div
              v-for="piece in maskPieces"
              :key="`mask-piece-${piece.stepId}`"
              class="mask-piece"
              :class="{ assembled: isMaskPieceAssembled(piece.stepId), active: currentStep === piece.stepId && snappingPiece }"
              :style="{
                clipPath: piece.clipPath,
                '--piece-offset-x': piece.offsetX,
                '--piece-offset-y': piece.offsetY,
                '--piece-rotate': piece.rotate,
                '--piece-delay': piece.delay
              }"
            />
          </div>
          <div class="mask-glow" :class="{ active: maskAwake }" />
        </div>

        <!-- 法阵圆环 + 五个符文节点 -->
        <svg class="pentagram-ring" viewBox="0 0 500 500" style="pointer-events: none; position: absolute; inset: 0; z-index: 2; overflow: visible;">
          <defs>
            <linearGradient id="token-base" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#1A2018" />
              <stop offset="20%" stop-color="#3A2318" />
              <stop offset="50%" stop-color="#6B4E2E" />
              <stop offset="80%" stop-color="#3A2318" />
              <stop offset="100%" stop-color="#1A2018" />
            </linearGradient>
            
            <radialGradient id="bronze-base" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stop-color="#2c3c30" />
              <stop offset="50%" stop-color="#1c2d24" />
              <stop offset="80%" stop-color="#121e16" />
              <stop offset="100%" stop-color="#0a120a" />
            </radialGradient>
            
            <!-- 材质渐变定义 -->
            <linearGradient id="wood-texture" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#2a1810" />
              <stop offset="20%" stop-color="#3d2416" />
              <stop offset="50%" stop-color="#4a2e1b" />
              <stop offset="80%" stop-color="#3d2416" />
              <stop offset="100%" stop-color="#2a1810" />
            </linearGradient>
            
            <!-- 边缘流光渐变 -->
            <linearGradient id="gold-edge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#C89B3C" stop-opacity="0.8" />
              <stop offset="50%" stop-color="#b88645" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#C89B3C" stop-opacity="0.5" />
            </linearGradient>

            <filter id="token-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="8" dy="12" stdDeviation="6" flood-color="#000" flood-opacity="0.8" />
            </filter>
            <!-- 毛笔边缘滤镜与投影 -->
            <filter id="brush-stroke" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <!-- 墨迹晕染扩散滤镜 -->
            <filter id="ink-spread" x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation="0.8" result="blur" />
              <feComponentTransfer in="blur" result="glow">
                <feFuncA type="linear" slope="1.2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="mask-shards-clip" clipPathUnits="userSpaceOnUse">
              <polygon
                v-for="piece in maskPieces.filter((piece) => isMaskPieceAssembled(piece.stepId))"
                :key="`mask-shards-clip-${piece.stepId}`"
                :points="maskPieceSvgPoints(piece.clipPath)"
              />
            </clipPath>
          </defs>
          <!-- 外圈五边形基底线 -->
          <polygon :points="pentagonPoints()" fill="none"
            stroke="rgba(200,164,78,0.05)" stroke-width="1" />

          <!-- 已激活的连接线（按顺序连五边形） -->
          <template v-for="(step, idx) in steps" :key="'line-' + step.id">
            <line v-if="idx < steps.length - 1 && step.completed && steps[idx + 1]?.completed"
              :x1="pentagramLine(idx).x1" :y1="pentagramLine(idx).y1"
              :x2="pentagramLine(idx).x2" :y2="pentagramLine(idx).y2"
              stroke="#c8a44e" stroke-width="2" opacity="0.8"
              class="active-line" />
            <!-- 最后一步回到起点 -->
            <line v-if="idx === steps.length - 1 && step.completed && steps[0]?.completed"
              :x1="pentagramLine(idx).x1" :y1="pentagramLine(idx).y1"
              :x2="pentagramLine(idx).x2" :y2="pentagramLine(idx).y2"
              stroke="#c8a44e" stroke-width="2" opacity="0.8"
              class="active-line" />
          </template>

          <!-- 五芒星内线（全部完成才显示） -->
          <polygon v-if="allCompleted"
            :points="starPolygonPoints()"
            fill="none" stroke="rgba(200,164,78,0.35)" stroke-width="1.5"
            class="star-inner" />
          <polygon v-if="allCompleted"
            :points="starPolygonPoints()"
            fill="none" stroke="rgba(200,164,78,0.15)" stroke-width="4"
            class="star-inner-glow" style="animation-delay: 0.2s" />

          <!-- 五个符文节点 -->
          <g v-for="(step, i) in steps" :key="'node-' + step.id" class="rune-node"
            :transform="`translate(${nodePos(i).x}, ${nodePos(i).y}) scale(0.85)`"
            :class="{ 
              completed: step.completed, 
              active: currentStep === step.id,
              'next-target': nextStepId === step.id,
              disabled: !step.completed && nextStepId !== step.id,
              pressing: pressingNodeId === step.id,
              error: errorNodeId === step.id
            }"
            @mousedown.stop="startPress(step.id)"
            @mouseup.stop="stopPress"
            @mouseleave.stop="stopPress"
            @touchstart.stop.prevent="startPress(step.id)"
            @touchend.stop.prevent="stopPress"
            @touchcancel.stop.prevent="stopPress"
            style="pointer-events: auto; cursor: pointer;">
            
            <g :class="{ 'shake-animation': errorNodeId === step.id }">
              <g class="node-content-group">
                <!-- 蓄力法阵 (手绘墨迹/血迹古法阵) -->
                <g v-if="pressingNodeId === step.id" class="retro-progress-group active">
                  <!-- 背景图腾隐隐浮现 -->
                  <g class="progress-fade" filter="url(#brush-stroke)">
                    <!-- 古老法印底纹 -->
                    <circle cx="0" cy="0" r="35" fill="none" :stroke="nodeColors[i]" stroke-width="1.5" opacity="0.3" />
                    <polygon points="0,-35 30,-10 18,25 -18,25 -30,-10" fill="none" :stroke="nodeColors[i]" stroke-width="1.5" opacity="0.4" />
                    <polygon points="0,35 -30,10 -18,-25 18,-25 30,10" fill="none" :stroke="nodeColors[i]" stroke-width="1.5" opacity="0.4" />
                  </g>

                  <!-- 旋转的古文字符 -->
                  <g class="progress-rotate">
                    <text v-for="n in 8" :key="'rune-'+n"
                          :transform="`rotate(${n * 45}) translate(0, -52)`"
                          text-anchor="middle" dominant-baseline="middle"
                          font-family="var(--font-title)" font-size="12"
                          :fill="nodeColors[i]" filter="url(#brush-stroke)"
                          style="text-shadow: 0 0 4px rgba(0,0,0,0.8)">
                       {{ ['天','地','玄','黄','宇','宙','洪','荒'][n-1] }}
                    </text>
                  </g>

                  <!-- 毛笔/血迹边缘的主进度圈 -->
                  <circle cx="0" cy="0" r="42" fill="none" :stroke="nodeColors[i]" stroke-width="5"
                          stroke-linecap="round"
                          stroke-dasharray="263.89"
                          class="progress-circle-1"
                          filter="url(#ink-spread)" />
                          
                  <!-- 逆向生长的残缺内圈，增加野性 -->
                  <circle cx="0" cy="0" r="36" fill="none" :stroke="nodeColors[i]" stroke-width="2"
                          stroke-linecap="round" opacity="0.7"
                          stroke-dasharray="226.19"
                          class="progress-circle-2"
                          filter="url(#brush-stroke)" />
                </g>

                <!-- 节点青铜法阵/八边形形态 -->
              <g class="token-shape-group" filter="url(#token-shadow)">
                <!-- 八边形青铜底板 (外接圆半径约 50) -->
                <polygon points="50,0 35.36,35.36 0,50 -35.36,35.36 -50,0 -35.36,-35.36 0,-50 35.36,-35.36"
                  :fill="step.completed ? 'rgba(28, 45, 36, 0.4)' : 'url(#bronze-base)'"
                  :stroke="step.completed ? nodeColors[i] : '#3b7a57'"
                  :stroke-width="step.completed ? 2 : 1.5" class="node-bg token-path" />
                
                <!-- 内部圆环装饰 -->
                <circle cx="0" cy="0" r="42" fill="none" stroke="#2a4534" stroke-width="1.5" opacity="0.6" />
                <circle cx="0" cy="0" r="38" fill="none" stroke="#3b7a57" stroke-width="0.5" stroke-dasharray="4 4" opacity="0.4" />
                
                <!-- 铜绿与裂纹纹理 -->
                <path v-if="!step.completed" d="M -20,-30 L -10,-10 L 0,-15 M 20,30 L 10,10 L 15,0" stroke="#1c2a1c" stroke-width="1" opacity="0.8" fill="none" />
                <path v-if="!step.completed" d="M -30,20 Q -20,10 -10,25 M 30,-20 Q 20,-10 10,-25" stroke="#3b7a57" stroke-width="1.5" opacity="0.3" fill="none" />
                <circle v-if="!step.completed" cx="-15" cy="20" r="4" fill="#3b7a57" opacity="0.2" filter="blur(2px)" />
                <circle v-if="!step.completed" cx="20" cy="-15" r="6" fill="#3b7a57" opacity="0.2" filter="blur(2px)" />

                <!-- 脉冲高光边缘（当前需要点击的节点） -->
                <polygon v-if="nextStepId === step.id" points="50,0 35.36,35.36 0,50 -35.36,35.36 -50,0 -35.36,-35.36 0,-50 35.36,-35.36" fill="none"
                  :stroke="nodeColors[i]" stroke-width="2" opacity="0.8"
                  class="pulse-ring" />
                  
                <!-- 流光边框（长按时显现） -->
                <polygon v-if="pressingNodeId === step.id" points="50,0 35.36,35.36 0,50 -35.36,35.36 -50,0 -35.36,-35.36 0,-50 35.36,-35.36" fill="none"
                  stroke="url(#gold-edge)" stroke-width="3"
                  class="flowing-light-border" />

                <!-- 傩戏纹样核心 (放大的兽首/鬼纹) -->
                <!-- 选中/hover时发光，或者默认有一点高光 -->
                <g :stroke="nextStepId === step.id ? '#B5452C' : (step.completed ? nodeColors[i] : '#4a8b6c')" 
                   :opacity="nextStepId === step.id ? 1 : 0.4" 
                   fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                   class="mask-pattern"
                   style="transition: all 0.3s;"
                   :filter="nextStepId === step.id ? 'drop-shadow(0 0 6px rgba(255,100,100,0.8))' : ''">
                  <!-- 净坛：抽象水波/辟邪兽首 -->
                  <path v-if="step.id === 0" d="M -15,-10 Q 0,-20 15,-10 M -20,0 Q 0,-10 20,0 M -15,10 Q 0,0 15,10 M 0,-5 L 0,15" />
                  <!-- 请神：对称犄角与大眼 -->
                  <path v-else-if="step.id === 1" d="M -20,-15 C -10,-25 -5,-25 0,-15 C 5,-25 10,-25 20,-15 M -10,0 A 4,4 0 1,0 -2,0 A 4,4 0 1,0 -10,0 M 2,0 A 4,4 0 1,0 10,0 A 4,4 0 1,0 2,0 M -5,15 Q 0,20 5,15" />
                  <!-- 献供：獠牙大口与酒器 -->
                  <path v-else-if="step.id === 2" d="M -15,-10 L 15,-10 L 10,15 L -10,15 Z M -5,15 L -5,25 M 5,15 L 5,25 M -15,0 L 15,0" />
                  <!-- 颂咒：旋转云雷与张口 -->
                  <path v-else-if="step.id === 3" d="M -15,0 A 15,15 0 0,1 15,0 A 15,15 0 0,1 -15,0 M -8,-5 A 3,3 0 1,1 -2,-5 M 2,-5 A 3,3 0 1,1 8,-5 M -5,5 Q 0,15 5,5 Z" />
                  <!-- 开面：完整对称面具 -->
                  <path v-else-if="step.id === 4" d="M 0,-20 Q 20,-20 20,0 Q 20,25 0,25 Q -20,25 -20,0 Q -20,-20 0,-20 M -8,-5 L -2,-5 M 2,-5 L 8,-5 M 0,5 L 0,15 M -5,15 Q 0,20 5,15" />
                  <!-- 默认 -->
                  <path v-else d="M -15,-15 L 15,-15 L 15,15 L -15,15 Z M -5,-5 L 5,5 M -5,5 L 5,-5" />
                </g>
                
                <!-- 锁定完成后的朱砂封印痕迹 -->
                <path v-if="step.completed" d="M -20,-20 Q 20,0 -20,20 M 15,-25 Q -10,0 15,25" fill="none" stroke="#B5452C" stroke-width="4" stroke-linecap="round" opacity="0.9" filter="url(#brush-stroke)" style="mix-blend-mode: color-burn;" />
              </g>

              <!-- 步骤名称 (放在纹样中央) -->
              <!-- 悬停/选中时变成朱砂红 #B5452C -->
              <text x="0" y="2"
                text-anchor="middle" dominant-baseline="middle"
                :fill="nextStepId === step.id ? '#B5452C' : (step.completed ? nodeColors[i] : 'rgba(232,224,212,0.6)')"
                font-family="var(--font-title)" font-size="20"
                font-weight="bold"
                letter-spacing="2"
                class="step-name-text"
                style="pointer-events: none; text-shadow: 0 2px 4px rgba(0,0,0,0.9);">
                <!-- 因为 letter-spacing 会导致整体右偏，所以需要向左偏移一点，或者直接写分开的两个字 -->
                <tspan x="-12" class="step-char">{{ step.name[0] }}</tspan>
                <tspan x="12" class="step-char">{{ step.name[1] }}</tspan>
              </text>

              <!-- 装饰文字：两侧云篆/卦符 -->
              <text x="-38" y="0" dominant-baseline="middle" writing-mode="vertical-rl" fill="rgba(200,164,78,0.15)" font-size="6" letter-spacing="1" style="pointer-events: none;">☰☱☲☳</text>
              <text x="38" y="0" dominant-baseline="middle" writing-mode="vertical-rl" fill="rgba(200,164,78,0.15)" font-size="6" letter-spacing="1" style="pointer-events: none;">☴☵☶☷</text>

              <!-- 步骤解释小字 (悬停时显示) -->
              <g class="step-desc-group" style="pointer-events: none; transition: opacity 0.3s;" :class="{ 'visible': nextStepId === step.id }">
                <text x="0" y="70"
                  text-anchor="middle"
                  :fill="nextStepId === step.id ? '#B5452C' : 'rgba(200,164,78,0.55)'"
                  font-family="var(--font-body)" font-size="10"
                  letter-spacing="1"
                  style="text-shadow: 0 1px 2px rgba(0,0,0,0.8);">
                  {{ step.description }}
                </text>
              </g>

              <!-- 蓄力粒子吸附特效（流动的墨迹或鬼火碎片） -->
                <g v-if="pressingNodeId === step.id" class="absorb-particles" style="pointer-events: none;" filter="url(#ink-spread)">
                  <circle cx="0" cy="0" r="28" fill="none" :stroke="nodeColors[i]" stroke-width="2.5" stroke-dasharray="2 12" class="particle-ring particle-ring-1" />
                  <circle cx="0" cy="0" r="45" fill="none" :stroke="nodeColors[i]" stroke-width="1.5" stroke-dasharray="1 15" opacity="0.7" class="particle-ring particle-ring-2" />
                  <circle cx="0" cy="0" r="65" fill="none" :stroke="nodeColors[i]" stroke-width="1" stroke-dasharray="1 20" opacity="0.4" class="particle-ring particle-ring-3" />
                </g>

              <!-- 提示点击/长按 (已删除，避免重复) -->
              <g v-if="false" class="click-hint-group" style="pointer-events: none;">
                <text x="0" y="-78" text-anchor="middle" :fill="nodeColors[i]" font-size="12" font-family="var(--font-body)" letter-spacing="3" opacity="0.8">{{ step.name }}</text>
              </g>

              <!-- 封印印章 (仅在步骤完成后显示) -->
              <g v-if="step.completed" :transform="`translate(25, -25) rotate(${i * 45 - 15})`" opacity="0.85" style="pointer-events: none; mix-blend-mode: multiply;">
                <g class="node-stamp stamp-appear">
                  <!-- 不规则的外框，模拟印泥溢出和残缺 -->
                  <path d="M-14,-15 Q-5,-16 13,-14 Q16,-5 15,13 Q5,16 -13,14 Q-16,5 -15,-13 Z" fill="none" stroke="#812416" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M-13,-14 L-8,-14 M13,-10 L13,-5 M10,14 L5,14 M-14,8 L-14,3" fill="none" stroke="#040303" stroke-width="3" /> <!-- 模拟外框断裂 -->
                  
                  <!-- 印泥底色（极其斑驳） -->
                  <path d="M-12,-12 L12,-12 L12,12 L-12,12 Z" fill="#812416" opacity="0.15" />
                  
                  <text x="-7" y="-7" fill="#812416" font-size="11" font-family="var(--font-title)" text-anchor="middle" dominant-baseline="central" font-weight="900" letter-spacing="-1">{{ stampData[i].text[0] }}</text>
                  <text x="7" y="-7" fill="#812416" font-size="11" font-family="var(--font-title)" text-anchor="middle" dominant-baseline="central" font-weight="900" letter-spacing="-1">{{ stampData[i].text[1] }}</text>
                  <text x="-7" y="7" fill="#812416" font-size="11" font-family="var(--font-title)" text-anchor="middle" dominant-baseline="central" font-weight="900" letter-spacing="-1">{{ stampData[i].text[2] }}</text>
                  <text x="7" y="7" fill="#812416" font-size="11" font-family="var(--font-title)" text-anchor="middle" dominant-baseline="central" font-weight="900" letter-spacing="-1">{{ stampData[i].text[3] }}</text>
                  
                  <!-- 更多的残缺遮罩/斑驳点，模拟纸张纹理和印泥不均 -->
                  <circle cx="8" cy="8" r="3.5" fill="#040303" filter="blur(1px)" />
                  <circle cx="-10" cy="10" r="2.5" fill="#040303" />
                  <circle cx="0" cy="-12" r="3" fill="#040303" />
                  <circle cx="-5" cy="-2" r="1.5" fill="#040303" opacity="0.8"/>
                  <circle cx="5" cy="4" r="2" fill="#040303" opacity="0.6"/>
                  <path d="M-12,0 Q-8,5 -12,10" stroke="#040303" stroke-width="2" fill="none" />
                </g>
              </g>
              
              <!-- 完成标记发光 -->
              <polygon v-if="step.completed" points="50,0 35.36,35.36 0,50 -35.36,35.36 -50,0 -35.36,-35.36 0,-50 35.36,-35.36" fill="none"
                :stroke="nodeColors[i]" stroke-width="2" opacity="0.6"
                class="seal-glow" />
                
              <!-- 完成时的金粉飘落特效 -->
              <g v-if="step.completed" class="gold-dust-falling">
                <circle cx="-12" cy="-20" r="2" fill="#C89B3C">
                  <animate attributeName="cy" from="-20" to="50" dur="2s" fill="freeze" />
                  <animate attributeName="opacity" from="1" to="0" dur="2s" fill="freeze" />
                </circle>
                <circle cx="6" cy="-20" r="2.5" fill="#C89B3C">
                  <animate attributeName="cy" from="-20" to="50" dur="1.5s" fill="freeze" />
                  <animate attributeName="opacity" from="1" to="0" dur="1.5s" fill="freeze" />
                </circle>
                <circle cx="18" cy="-20" r="2" fill="#C89B3C">
                  <animate attributeName="cy" from="-20" to="50" dur="2.5s" fill="freeze" />
                  <animate attributeName="opacity" from="1" to="0" dur="2.5s" fill="freeze" />
                </circle>
                <circle cx="-3" cy="-10" r="1.5" fill="#C89B3C">
                  <animate attributeName="cy" from="-10" to="50" dur="1.8s" fill="freeze" />
                  <animate attributeName="opacity" from="1" to="0" dur="1.8s" fill="freeze" />
                </circle>
                <circle cx="10" cy="-15" r="1.5" fill="#C89B3C">
                  <animate attributeName="cy" from="-15" to="50" dur="2.2s" fill="freeze" />
                  <animate attributeName="opacity" from="1" to="0" dur="2.2s" fill="freeze" />
                </circle>
              </g>

              </g>
            </g>
          </g>
        </svg>

        <!-- 全部完成后的法阵显化效果 -->
        <div v-if="allCompleted" class="altar-seal">
          <span class="seal-char">&#9762;</span>
        </div>
      </div>

    </div>

    <!-- 预留空间的进入按钮容器 -->
    <div class="enter-wrapper" v-if="isEntering">
      <transition name="nuo-fade" appear>
        <div class="enter-modal-overlay">
          
          <!-- SVG 滤镜定义：纸张撕裂与水墨晕染 -->
          <svg style="width:0; height:0; position:absolute;">
            <filter id="torn-paper">
              <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
            </filter>
            <filter id="ink-bleed">
              <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation="0.5" />
            </filter>
          </svg>

          <div class="enter-modal-paper">
            <!-- 破损背景纹理 -->
            <div class="paper-texture"></div>

            <!-- 顶部装饰：星斗/云篆 -->
            <div class="modal-decor-top">
               <span class="cloud-rune">龘</span>
            </div>

            <!-- 边缘残印 -->
            <div class="modal-broken-seal">北极<br/>驱邪</div>

            <div class="modal-content">
              <p class="qianyu-text">{{ currentQianyu }}</p>
              <h2 class="enter-title">神魂归位</h2>
              
              <!-- 飘落粒子 -->
              <div class="modal-particles">
                <div v-for="i in 25" :key="'gp-'+i" class="gold-dust" :style="{
                  left: `${5 + Math.random() * 90}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1.5 + Math.random() * 3}s`,
                  transform: `scale(${0.5 + Math.random() * 1})`
                }"></div>
              </div>
            </div>

            <!-- 令牌按钮 -->
            <button class="token-btn" @click="enterSite" @mouseenter="playDrum">
              <div class="token-inner">
                <span class="token-text">触碰入境</span>
              </div>
            </button>
          </div>

        </div>
      </transition>
    </div>

    <!-- 沉浸式转场遮罩 -->
    <div class="transition-overlay" :class="{ active: isTransitioning }" />
  </div>
</template>

<style scoped>
/* ===== 页面骨架 ===== */
.ritual-page {
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center; /* 居中对齐 */
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 0; /* 移除内边距，完全由内部flex控制 */
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

/* ===== 符箓挂饰 ===== */
.talisman {
  position: absolute;
  top: -20px;
  width: 100px; /* 放大：从85px加宽到100px */
  height: 450px; /* 放大：从380px加长到450px */
  /* 使用土黄/赭石色渐变，降低明度与饱和度 */
  background: linear-gradient(180deg, rgba(201, 135, 38, 0.75) 0%, rgba(181, 124, 28, 0.85) 50%, rgba(139, 90, 43, 0.95) 100%);
  border: none; /* 移除外边框，让毛边更自然 */
  z-index: 1;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 50px; /* 等比例增加内边距 */
  transform-origin: top center;
  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  box-shadow: inset 0 0 30px rgba(60, 30, 10, 0.6), 0 15px 25px rgba(0,0,0,0.5);
  /* 手撕毛边与火烧残缺效果 */
  clip-path: polygon(
    0% 0%, 100% 0%, 
    98% 10%, 100% 20%, 96% 30%, 100% 40%, 97% 50%, 100% 60%, 95% 70%, 99% 80%, 94% 90%, 
    85% 100%, 75% 92%, 60% 98%, 50% 90%, 35% 96%, 20% 88%, 5% 98%, 
    0% 90%, 4% 80%, 0% 70%, 5% 60%, 0% 50%, 3% 40%, 0% 30%, 4% 20%, 0% 10%
  );
}

/* 内部红框也做成残缺状 */
.talisman::before {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(160, 20, 20, 0.5); /* 暗朱砂红 */
  clip-path: polygon(
    0% 0%, 100% 0%, 
    98% 15%, 100% 30%, 96% 45%, 100% 60%, 95% 75%, 99% 90%, 
    80% 100%, 60% 94%, 40% 98%, 20% 92%, 
    0% 90%, 4% 75%, 0% 60%, 5% 45%, 0% 30%, 3% 15%
  );
  pointer-events: none;
}

/* 噪点做旧、水渍与焦痕 */
.talisman::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: 
    url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.35'/%3E%3C/svg%3E"),
    radial-gradient(circle at 70% 80%, rgba(30,10,0,0.4) 0%, transparent 40%), /* 底部烧焦黑斑 */
    radial-gradient(circle at 30% 20%, rgba(80,20,0,0.2) 0%, transparent 50%); /* 顶部水渍 */
  mix-blend-mode: multiply; /* 正片叠底，融入底层 */
  pointer-events: none;
}

.talisman-left {
  left: 6%; /* 微调位置避免过于靠边 */
  animation: sway-fast 3s ease-in-out infinite alternate;
}

.talisman-right {
  right: 5%; /* 微调位置避免过于靠边 */
  animation: sway-fast 3.5s ease-in-out infinite alternate-reverse;
}

/* 符箓内部元素样式 */
.talisman-text-columns {
  display: flex;
  flex-direction: row-reverse; /* 古代书写顺序：从右到左 */
  gap: 12px;
  justify-content: center;
}

.talisman-text {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: #8b0000; /* 深朱砂红 */
  writing-mode: vertical-rl;
  text-orientation: upright;
  font-size: 1.4rem; /* 放大文字 */
  font-weight: bold;
  letter-spacing: 0.2em;
  opacity: 0.85;
  z-index: 2;
  mix-blend-mode: color-burn; /* 线性加深，模拟墨水渗入纸张 */
  filter: drop-shadow(0px 0px 1px rgba(139, 0, 0, 0.3)); /* 轻微飞白晕染感 */
}

.talisman-text-large {
  font-size: 2.8rem; /* 放大主字 */
  margin-bottom: 12px;
  letter-spacing: 0;
  opacity: 0.9;
  filter: drop-shadow(1px 1px 0px rgba(0,0,0,0.1));
}

.talisman-stars {
  color: rgba(139, 0, 0, 0.6);
  font-size: 0.9rem;
  line-height: 0.6;
  margin-bottom: 18px;
  z-index: 2;
  mix-blend-mode: color-burn;
}

.talisman-cloud-rune {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: rgba(139, 0, 0, 0.7);
  font-size: 2.2rem; /* 放大云篆 */
  margin-bottom: 18px;
  z-index: 2;
  mix-blend-mode: color-burn;
  transform: scaleY(1.5); /* 拉长模拟云篆 */
}

.talisman-bottom-runes {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: rgba(0, 0, 0, 0.6); /* 底部用黑墨 */
  font-size: 2.2rem; /* 放大底部符文 */
  margin-top: auto;
  margin-bottom: 40px;
  z-index: 2;
  mix-blend-mode: multiply;
  filter: blur(0.5px); /* 墨水晕开 */
}

.talisman-seal {
  position: absolute;
  top: 45%;
  right: 15px; /* 相应调整位置 */
  width: 40px; /* 放大印章 */
  height: 60px; /* 放大印章 */
  border: 2px solid rgba(160, 20, 20, 0.6);
  color: rgba(160, 20, 20, 0.6);
  font-family: 'Ma Shan Zheng', var(--font-title);
  font-size: 0.9rem; /* 放大印章内文字 */
  display: flex;
  align-items: center;
  justify-content: center;
  writing-mode: vertical-rl;
  z-index: 2;
  mix-blend-mode: multiply;
  transform: rotate(-15deg);
  /* 印章残缺 */
  clip-path: polygon(0 0, 80% 5%, 100% 20%, 95% 80%, 100% 100%, 20% 95%, 0 80%);
}

@keyframes sway-slow {
  0% { transform: rotate(-3deg) translateY(0); }
  50% { transform: rotate(1deg) translateY(5px); }
  100% { transform: rotate(4deg) translateY(0); }
}

@keyframes sway-fast {
  0% { transform: rotate(-8deg) translateY(0); }
  50% { transform: rotate(2deg) translateY(8px); }
  100% { transform: rotate(10deg) translateY(0); }
}

/* ===== 时辰显示 ===== */
.shichen-container {
  position: absolute;
  top: 40px;
  right: 180px; /* 大幅度向左移动，彻底避开右侧符箓的摆动范围 */
  z-index: 10;
  display: flex;
  gap: 12px;
  pointer-events: none;
  opacity: 0.85;
}

.shichen-name {
  font-family: var(--font-title);
  font-size: 2rem;
  color: var(--nuo-gold);
  writing-mode: vertical-rl;
  text-shadow: 0 0 15px rgba(200, 164, 78, 0.6);
  border-left: 1px solid rgba(200, 164, 78, 0.3);
  padding-left: 12px;
  letter-spacing: 0.2em;
}

.shichen-desc {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--nuo-patina);
  writing-mode: vertical-rl;
  letter-spacing: 0.3em;
  padding-top: 8px;
  text-shadow: 0 0 5px rgba(0,0,0,0.8);
}

/* ===== 文化碎片 (神秘火光) ===== */
.fragments-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1; /* 降低层级，让其融入背景并可能被更上层的烟雾(z-index:1/2)遮挡，增加空间深度 */
  mix-blend-mode: screen; /* 统一色调：用滤镜混合模式让它和背景火光更融合 */
}

.culture-fragment {
  position: absolute;
  pointer-events: auto;
  cursor: pointer;
  /* 添加平滑的 transform 过渡，让由 requestAnimationFrame 驱动的位置变化更丝滑 */
  transition: opacity 0.5s;
}

.fragment-spark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  /* 暖橙色呼应中间的火堆 */
  background: radial-gradient(circle, rgba(212, 106, 36, 0.3) 0%, transparent 60%);
  box-shadow: 0 0 15px rgba(212, 106, 36, 0.2), 0 0 30px rgba(184, 50, 48, 0.1);
  animation: ghost-fire-breathe 3.5s ease-in-out infinite, ghost-fire-float 4.5s ease-in-out infinite;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
}

.spark-rune {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: rgba(255, 215, 140, 0.7); /* 发光的“炁”字篆体感 */
  font-size: 1.1rem;
  text-shadow: 0 0 8px rgba(255, 215, 140, 0.8), 0 0 15px rgba(212, 106, 36, 0.6);
  transition: all 0.5s;
}

@keyframes ghost-fire-breathe {
  0%, 100% { opacity: 0.6; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.1); }
}

@keyframes ghost-fire-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); } /* 轻微上下漂浮 */
}

.culture-fragment:hover .fragment-spark {
  transform: scale(1.4);
  background: radial-gradient(circle, rgba(212, 106, 36, 0.5) 0%, transparent 70%);
  box-shadow: 0 0 25px rgba(212, 106, 36, 0.4), 0 0 45px rgba(184, 50, 48, 0.3);
}

.culture-fragment:hover .spark-rune {
  opacity: 1;
  color: rgba(255, 230, 180, 1);
  text-shadow: 0 0 12px rgba(255, 215, 140, 1), 0 0 25px rgba(212, 106, 36, 0.9);
}

.culture-fragment.found .fragment-spark {
  /* 移除原本 found 状态下将 scale 和 opacity 设为 0 的代码 */
  /* 让光点保持显示，只稍微改变一下状态，比如颜色变暗一点 */
  background: radial-gradient(circle, rgba(212, 106, 36, 0.2) 0%, transparent 60%);
}

.fragment-text {
  position: absolute;
  top: 50%;
  left: 45px; /* 默认在偏远一点的地方隐藏 */
  transform: translateY(-50%);
  height: max-content;
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: #e8d098; /* 古老金 */
  font-size: 1.3rem; 
  writing-mode: vertical-rl; /* 竖排毛笔字 */
  letter-spacing: 0.2em;
  opacity: 0;
  filter: blur(8px);
  pointer-events: none;
  transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  text-shadow: 0 0 10px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); 
}

.culture-fragment:hover .fragment-text,
.culture-fragment.found .fragment-text {
  opacity: 0.95;
  filter: blur(0);
  left: 55px; /* 优雅地浮现 */
}

/* 4秒后文字彻底消失 */
.culture-fragment.hiding .fragment-text {
  opacity: 0;
  filter: blur(8px);
  left: 45px;
  transition: all 1.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.ritual-page::before {
  content: '';
  position: absolute;
  inset: 0;
  /* 恢复原本的背景压暗效果，因为探照灯被移除了 */
  background: radial-gradient(circle at center, rgba(10, 10, 15, 0.75) 0%, rgba(5, 5, 8, 0.95) 100%);
  pointer-events: none;
  z-index: 0;
}

.ritual-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 800px;
  min-height: 100vh;
  position: relative;
  z-index: 2;
  gap: 0;
  margin-top: 0;
}

/* ===== 标题 ===== */
.ritual-header {
  text-align: center;
  position: relative;
  width: 100%;
  margin-bottom: 10px;
  z-index: 10;
}

.ritual-title-img {
  display: block;
  max-width: 450px; /* 放大标题 */
  height: auto;
  margin: 0 auto 4px;
  filter: drop-shadow(0 0 20px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 10px rgba(200, 164, 78, 0.6));
  mix-blend-mode: screen;
}

.ritual-subtitle-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.ornament {
  color: var(--nuo-gold-30);
  font-size: 1rem; /* 稍微放大一点 */
}

.ritual-desc {
  color: var(--nuo-bone);
  font-family: var(--font-body);
  font-size: 1.5rem; /* 再次放大文字 */
  font-weight: 600; /* 加粗 */
  letter-spacing: 0.3em;
  min-height: 1.4em;
  transition: all 0.8s var(--nuo-ease);
  text-transform: uppercase;
  text-shadow: 0 0 15px rgba(0, 0, 0, 1), 0 2px 5px rgba(0,0,0,1); /* 增强背景对比度 */
}

.ritual-instruction {
  margin-top: 10px;
  color: rgba(200, 164, 78, 0.72);
  font-family: var(--font-body);
  font-size: 0.82rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.9);
  opacity: 0.9;
}

.clue-hint-container {
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%) translateX(10px);
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 20;
  pointer-events: none;
  white-space: nowrap;
}

.clue-hint-text {
  color: #ffaa00;
  font-family: var(--font-body);
  font-weight: bold;
  font-size: 1.15rem;
  letter-spacing: 0.1em;
  text-shadow: 0 0 8px rgba(255,170,0,0.6);
  margin: 0;
  line-height: 1.4;
  text-align: left;
}

.bounce-arrow-left {
  animation: bounce-left 1.5s infinite;
  filter: drop-shadow(0 0 5px rgba(255,170,0,0.6));
}

@keyframes bounce-left {
  0%, 20%, 50%, 80%, 100% { transform: translateX(0); }
  40% { transform: translateX(-6px); }
  60% { transform: translateX(-3px); }
}

@media (max-width: 768px) {
  .clue-hint-container {
    left: 50%;
    top: 100%;
    transform: translateX(-50%) translateY(10px);
    flex-direction: column;
  }
  .bounce-arrow-left {
    transform: rotate(90deg);
  }
  @keyframes bounce-left {
    0%, 20%, 50%, 80%, 100% { transform: rotate(90deg) translateX(0); }
    40% { transform: rotate(90deg) translateX(-6px); }
    60% { transform: rotate(90deg) translateX(-3px); }
  }
  .clue-hint-text {
    text-align: center;
  }
}

.ritual-desc.error {
  color: #b83230;
  text-shadow: 0 0 20px rgba(184, 50, 48, 0.6), 0 2px 5px rgba(0,0,0,1);
  animation: shake-error 0.4s;
}

.ritual-body:has(.mask-center.awake) .ritual-desc {
  color: var(--nuo-gold);
  text-shadow: 0 0 15px var(--nuo-gold-30), 0 0 10px rgba(0,0,0,0.9);
}

/* ===== 祭坛区域：面具 + 法阵 ===== */
.ritual-altar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 0;
  pointer-events: none; /* 穿透，让下层节点可点 */
  width: 600px; /* 放大法阵 */
  height: 600px;
  transform: scale(1);
}

/* ===== 面具容器 ===== */
.mask-center {
  position: absolute;
  z-index: 3;
  width: 500px; /* 放大面具 */
  height: 500px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  overflow: visible;
  transition: filter 1.5s cubic-bezier(0.2, 0.8, 0.2, 1), clip-path 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.mask-three-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0.18;
  transition: opacity 0.45s ease, clip-path 0.35s ease;
}

.mask-three-layer.revealed {
  opacity: 1;
}

.mask-center :deep(canvas) {
  position: absolute;
  inset: 0;
  display: block;
  width: 100% !important;
  height: 100% !important;
  filter: drop-shadow(0 20px 30px rgba(0,0,0,0.8));
  transition: filter 1.2s ease;
}

.mask-center.snapping {
  animation: piece-snap 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes piece-snap {
  0% { transform: translate(-50%, -50%) scale(1); filter: brightness(1); }
  30% { transform: translate(-50%, -50%) scale(1.05) rotate(1deg); filter: brightness(1.5) drop-shadow(0 0 15px rgba(255, 200, 100, 0.5)); }
  60% { transform: translate(-50%, -50%) scale(0.98) rotate(-1deg); filter: brightness(1.2); }
  100% { transform: translate(-50%, -50%) scale(1) rotate(0); filter: brightness(1); }
}

.mask-center.awake {
  /* 优化金色光芒：边缘锐利发光，外围柔和过渡，仅从边缘散发 */
  filter: drop-shadow(0 0 8px rgba(255, 230, 150, 0.9)) drop-shadow(0 0 20px rgba(220, 120, 20, 0.7)) drop-shadow(0 0 45px rgba(180, 40, 10, 0.5));
  animation: mask-awaken-shake 3s cubic-bezier(0.36, 0.07, 0.19, 0.97) forwards;
  clip-path: none !important;
}

.mask-center.awake :deep(canvas) {
  clip-path: none !important;
}

.mask-assembly {
  position: absolute;
  inset: 0;
  z-index: 2;
  transition: opacity 0.7s ease;
}

.mask-assembly.done {
  opacity: 0;
}

.mask-piece {
  position: absolute;
  inset: 0;
  opacity: 0.34;
  transform: translate(var(--piece-offset-x), var(--piece-offset-y)) rotate(var(--piece-rotate)) scale(0.88);
  background:
    linear-gradient(145deg, rgba(86, 52, 26, 0.82), rgba(24, 12, 8, 0.9)),
    radial-gradient(circle at 35% 30%, rgba(230, 194, 122, 0.25), transparent 50%);
  border: 1px solid rgba(200, 164, 78, 0.2);
  box-shadow:
    inset 0 0 18px rgba(255, 220, 160, 0.08),
    inset 0 0 40px rgba(0, 0, 0, 0.55);
  filter: brightness(0.75) blur(0.5px) drop-shadow(0 12px 24px rgba(0, 0, 0, 0.75));
  backdrop-filter: blur(1px);
  transition:
    transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.6s ease,
    filter 0.8s ease,
    background 0.6s ease,
    border-color 0.6s ease;
  animation: shard-drift 6s ease-in-out infinite alternate;
  animation-delay: var(--piece-delay);
}

.mask-piece.assembled {
  opacity: 0;
  transform: translate(0, 0) rotate(0deg) scale(1);
  animation: none;
}

.mask-piece.active {
  animation: shard-lock 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes shard-drift {
  0% {
    transform: translate(var(--piece-offset-x), var(--piece-offset-y)) rotate(var(--piece-rotate)) scale(0.88);
  }
  100% {
    transform: translate(calc(var(--piece-offset-x) * 0.88), calc(var(--piece-offset-y) * 0.88 - 8px)) rotate(calc(var(--piece-rotate) * 1.08)) scale(0.91);
  }
}

@keyframes shard-lock {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
    filter: brightness(1) drop-shadow(0 8px 18px rgba(0, 0, 0, 0.75));
  }
  35% {
    transform: translate(0, 0) rotate(-1.5deg) scale(1.04);
    filter: brightness(1.45) drop-shadow(0 0 18px rgba(230, 194, 122, 0.55));
  }
  100% {
    transform: translate(0, 0) rotate(0deg) scale(1);
    filter: brightness(1) drop-shadow(0 8px 18px rgba(0, 0, 0, 0.75)) drop-shadow(0 0 14px rgba(200, 164, 78, 0.18));
  }
}

@keyframes mask-awaken-shake {
  0% { transform: translate(-50%, -50%) scale(1) translateY(0); filter: drop-shadow(0 0 8px rgba(255, 230, 150, 0.5)) drop-shadow(0 0 10px rgba(220, 120, 20, 0.4)); }
  
  /* 初期：低频深沉的共振 (前后位移与缩放，模拟心脏跳动) */
  10% { transform: translate(-50%, -50%) scale(1.02) translateY(-2px); filter: drop-shadow(0 0 10px rgba(255, 230, 150, 0.6)) drop-shadow(0 0 15px rgba(220, 120, 20, 0.5)); }
  15% { transform: translate(-50%, -50%) scale(0.99) translateY(1px); }
  25% { transform: translate(-50%, -50%) scale(1.04) translateY(-3px); filter: drop-shadow(0 0 12px rgba(255, 230, 150, 0.7)) drop-shadow(0 0 20px rgba(220, 120, 20, 0.6)); }
  30% { transform: translate(-50%, -50%) scale(0.98) translateY(1px); }
  
  /* 中期：高频剧烈的能量振荡 (极小幅度的快速横向与纵向交替位移，带有模糊残影) */
  40% { transform: translate(calc(-50% - 1px), calc(-50% - 1px)) scale(1.05); filter: drop-shadow(0 0 15px rgba(255, 230, 150, 0.8)) drop-shadow(0 0 30px rgba(220, 120, 20, 0.7)) blur(0.5px); }
  43% { transform: translate(calc(-50% + 2px), calc(-50% + 1px)) scale(1.05); filter: drop-shadow(0 0 15px rgba(255, 230, 150, 0.8)) drop-shadow(0 0 30px rgba(220, 120, 20, 0.7)) blur(0px); }
  46% { transform: translate(calc(-50% - 1px), calc(-50% + 2px)) scale(1.05); filter: drop-shadow(0 0 15px rgba(255, 230, 150, 0.8)) drop-shadow(0 0 30px rgba(220, 120, 20, 0.7)) blur(0.5px); }
  49% { transform: translate(calc(-50% + 1px), calc(-50% - 1px)) scale(1.05); filter: drop-shadow(0 0 15px rgba(255, 230, 150, 0.8)) drop-shadow(0 0 30px rgba(220, 120, 20, 0.7)) blur(0px); }
  
  52% { transform: translate(calc(-50% - 2px), calc(-50% - 1px)) scale(1.06); filter: drop-shadow(0 0 18px rgba(255, 230, 150, 0.9)) drop-shadow(0 0 40px rgba(220, 120, 20, 0.8)) blur(1px); }
  55% { transform: translate(calc(-50% + 2px), calc(-50% + 2px)) scale(1.06); filter: drop-shadow(0 0 18px rgba(255, 230, 150, 0.9)) drop-shadow(0 0 40px rgba(220, 120, 20, 0.8)) blur(0px); }
  58% { transform: translate(calc(-50% - 1px), calc(-50% + 2px)) scale(1.06); filter: drop-shadow(0 0 18px rgba(255, 230, 150, 0.9)) drop-shadow(0 0 40px rgba(220, 120, 20, 0.8)) blur(1px); }
  61% { transform: translate(calc(-50% + 2px), calc(-50% - 2px)) scale(1.06); filter: drop-shadow(0 0 18px rgba(255, 230, 150, 0.9)) drop-shadow(0 0 40px rgba(220, 120, 20, 0.8)) blur(0px); }

  /* 能量临界点：极高频微震，几乎是残影 */
  65% { transform: translate(calc(-50% - 3px), calc(-50% + 1px)) scale(1.08); filter: drop-shadow(0 0 20px rgba(255, 230, 150, 1)) drop-shadow(0 0 50px rgba(220, 120, 20, 0.9)) drop-shadow(0 0 60px rgba(180, 40, 10, 0.6)) blur(1px); }
  68% { transform: translate(calc(-50% + 3px), calc(-50% - 2px)) scale(1.08); filter: drop-shadow(0 0 20px rgba(255, 230, 150, 1)) drop-shadow(0 0 50px rgba(220, 120, 20, 0.9)) drop-shadow(0 0 60px rgba(180, 40, 10, 0.6)) blur(0.5px); }
  71% { transform: translate(calc(-50% - 2px), calc(-50% - 3px)) scale(1.08); filter: drop-shadow(0 0 20px rgba(255, 230, 150, 1)) drop-shadow(0 0 50px rgba(220, 120, 20, 0.9)) drop-shadow(0 0 60px rgba(180, 40, 10, 0.6)) blur(1px); }
  74% { transform: translate(calc(-50% + 3px), calc(-50% + 2px)) scale(1.08); filter: drop-shadow(0 0 20px rgba(255, 230, 150, 1)) drop-shadow(0 0 50px rgba(220, 120, 20, 0.9)) drop-shadow(0 0 60px rgba(180, 40, 10, 0.6)) blur(0.5px); }

  /* 最终爆发并稳定：悬浮于空中，神力充盈 */
  85% { transform: translate(-50%, -50%) scale(1.1) translateY(-6px); filter: drop-shadow(0 0 25px rgba(255, 230, 150, 1)) drop-shadow(0 0 60px rgba(220, 120, 20, 0.8)) drop-shadow(0 0 80px rgba(180, 40, 10, 0.5)) blur(0px); }
  100% { transform: translate(-50%, -50%) scale(1.08) translateY(-4px); filter: drop-shadow(0 0 12px rgba(255, 230, 150, 0.8)) drop-shadow(0 0 25px rgba(220, 120, 20, 0.6)) drop-shadow(0 0 45px rgba(180, 40, 10, 0.4)); }
}

.mask-glow {
  display: none; /* 移除死板的背景光斑，仅保留 mask-center 的边缘发光 */
}

.mask-glow.active {
  display: none;
}

@keyframes gold-burst {
  0% { transform: scale(0.8); opacity: 0; }
  80% { transform: scale(1.2); opacity: 0.8; }
  100% { transform: scale(1.5); opacity: 1; }
}

/* ===== 法阵 SVG ===== */
.pentagram-ring {
  width: 100%;
  height: 100%;
  z-index: 2; /* 改回低于面具的层级，防止线条挡住脸 */
  filter: drop-shadow(0 0 10px rgba(0,0,0,0.5));
}

/* 节点样式 */
.rune-node {
  transition: all 0.6s var(--nuo-ease);
  pointer-events: auto;
}

.node-content-group {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.rune-node:hover:not(.completed) .node-content-group {
  transform: translateY(-6px);
}
.rune-node:hover:not(.completed) .pulse-ring {
  stroke-width: 2.5;
  opacity: 0.9;
  filter: drop-shadow(0 0 5px var(--nuo-gold));
}

.rune-node polygon,
.rune-node text {
  transition: all 0.6s var(--nuo-ease);
}

.rune-node.disabled {
  opacity: 0.55;
  filter: grayscale(0.8);
  cursor: not-allowed;
}

.rune-node.next-target {
  cursor: pointer;
  pointer-events: auto;
  filter: drop-shadow(0 0 15px rgba(200, 164, 78, 0.4));
}

.rune-node.next-target:hover .node-bg {
  fill: rgba(200, 164, 78, 0.15);
  stroke: var(--nuo-gold);
}

.rune-node.next-target .pulse-ring {
  animation: pulse-polygon 2s infinite cubic-bezier(0.2, 0, 0.2, 1);
  transform-origin: 0 0;
}

.rune-node.pressing .node-bg {
  fill: rgba(200, 164, 78, 0.3);
  stroke: var(--nuo-gold);
  filter: drop-shadow(0 0 20px var(--nuo-gold));
  animation: node-shake 0.1s infinite alternate;
}

.rune-node.pressing .pulse-ring {
  animation-duration: 0.5s;
}

.flowing-light-border {
  stroke-dasharray: 60 312.6;
  animation: flowing-light 1s linear infinite;
  filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.8));
}

@keyframes flowing-light {
  to { stroke-dashoffset: -372.6; }
}

@keyframes node-shake {
  0% { transform: translate(-1px, -1px); }
  100% { transform: translate(1px, 1px); }
}

/* CSS Animations for Long Press Progress */
.retro-progress-group.active .progress-fade {
  animation: press-fade 1s linear forwards;
}

.retro-progress-group.active .progress-rotate {
  animation: press-rotate 1s linear forwards;
}

.retro-progress-group.active .progress-circle-1 {
  stroke-dashoffset: 263.89;
  transform: rotate(-90deg);
  transform-origin: 0 0;
  animation: press-dash-1 1s linear forwards;
}

.retro-progress-group.active .progress-circle-2 {
  stroke-dashoffset: 226.19;
  transform: rotate(180deg);
  transform-origin: 0 0;
  animation: press-dash-2 1s linear forwards;
}

@keyframes press-fade {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@keyframes press-rotate {
  0% { transform: rotate(0deg); opacity: 0.2; }
  100% { transform: rotate(250deg); opacity: 1; }
}

@keyframes press-dash-1 {
  0% { stroke-dashoffset: 263.89; }
  100% { stroke-dashoffset: 0; }
}

@keyframes press-dash-2 {
  0% { stroke-dashoffset: 226.19; }
  100% { stroke-dashoffset: 0; }
}

.rune-node.completed .seal-glow {
  animation: seal-breathe 2.5s infinite;
}

.rune-text {
  text-shadow: 0 0 10px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.9);
}

.step-label,
.step-label-desc {
  paint-order: stroke;
  stroke: rgba(0, 0, 0, 0.9);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.active-line {
  stroke-dasharray: 10 5;
  animation: dash-flow 1.5s linear infinite;
  filter: drop-shadow(0 0 8px var(--nuo-gold));
}

.click-hint-group {
  animation: float-hint 3.4s ease-in-out infinite;
}

@keyframes float-hint {
  0%, 100% { transform: translateY(0); opacity: 0.8; }
  50% { transform: translateY(-3px); opacity: 1; }
}

/* 蓄力粒子特效 */
.particle-ring {
  transform-origin: 0 0;
  animation: absorb 1s linear infinite;
}
.particle-ring-1 { animation-duration: 0.8s; }
.particle-ring-2 { animation-duration: 1.2s; }
.particle-ring-3 { animation-duration: 1.5s; }

@keyframes absorb {
  0% { transform: scale(1); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: scale(0.2); opacity: 0; }
}

.star-inner, .star-inner-glow {
  opacity: 0;
  animation: star-reveal 2s var(--nuo-ease) forwards;
  transform-origin: 250px 250px;
}

/* ===== 法阵封印 ===== */
.altar-seal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  pointer-events: none;
}

.seal-char {
  display: inline-block;
  font-size: 260px;
  color: rgba(200, 164, 78, 0.03);
  line-height: 1;
  animation: seal-spin 40s linear infinite;
}

/* ===== 进入区域 (新版：神秘主义帛书弹窗) ===== */
.enter-wrapper {
  position: fixed; /* 改为 fixed，确保相对于整个浏览器窗口定位 */
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  z-index: 1000;
  pointer-events: none; /* 让事件穿透到 overlay */
  display: flex;
  align-items: center;
  justify-content: center;
}

.enter-modal-overlay {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, rgba(10, 5, 5, 0.85) 0%, rgba(0, 0, 0, 0.98) 100%);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.enter-modal-paper {
  position: relative; /* 从 absolute 改为 relative */
  width: 340px;
  height: 480px;
  margin: auto; /* 添加 margin auto 保证绝对居中 */
  background: linear-gradient(135deg, rgba(56, 37, 24, 0.85) 0%, rgba(31, 20, 14, 0.75) 50%, rgba(18, 11, 8, 0.85) 100%); /* 调低透明度，露出一点背后的场景 */
  filter: url(#torn-paper) drop-shadow(0 0 30px rgba(0,0,0,0.9)) drop-shadow(0 0 15px rgba(201, 135, 38, 0.15));
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 30px;
  box-shadow: inset 0 0 40px rgba(0,0,0,0.9), inset 0 0 10px rgba(139, 37, 0, 0.4); /* 焦痕感 */
  backdrop-filter: blur(8px); /* 增加内部玻璃模糊，配合半透明背景 */
}

.paper-texture {
  position: absolute;
  inset: 0;
  background-image: 
    url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.25'/%3E%3C/svg%3E"),
    radial-gradient(circle at 70% 30%, rgba(60, 20, 10, 0.3) 0%, transparent 50%), /* 血渍/朱砂 */
    radial-gradient(circle at 30% 80%, rgba(0, 0, 0, 0.6) 0%, transparent 60%); /* 焦痕 */
  mix-blend-mode: multiply;
  pointer-events: none;
}

.modal-decor-top {
  position: relative;
  margin-bottom: 0px; /* 减小底部边距，让下面的文字上移 */
  z-index: 2;
}

.cloud-rune {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: rgba(139, 37, 0, 0.6); /* 暗朱砂红 */
  font-size: 3rem;
  mix-blend-mode: color-burn;
  transform: scaleY(1.5);
  display: block;
  filter: blur(0.5px);
}

.modal-broken-seal {
  position: absolute;
  top: 30px;
  right: 20px;
  width: 35px;
  height: 50px;
  border: 2px solid rgba(139, 37, 0, 0.7);
  color: rgba(139, 37, 0, 0.7);
  font-family: 'Ma Shan Zheng', var(--font-title);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  writing-mode: vertical-rl;
  z-index: 2;
  mix-blend-mode: multiply;
  transform: rotate(12deg);
  clip-path: polygon(0 0, 70% 10%, 100% 40%, 80% 100%, 10% 90%);
  filter: blur(0.3px);
}

.modal-content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.qianyu-text {
  font-family: var(--font-body);
  color: rgba(232, 224, 212, 0.65); /* 骨色变暗 */
  letter-spacing: 0.3em;
  margin-bottom: 25px;
  font-size: 0.9rem;
  writing-mode: vertical-rl; /* 竖排更显古韵 */
  position: absolute;
  right: 25px;
  top: 50%; /* 改为垂直居中定位 */
  transform: translateY(-50%); /* 配合top50%实现居中 */
  text-shadow: 0 0 5px rgba(0,0,0,0.8);
}

.enter-title {
  font-family: 'Ma Shan Zheng', var(--font-title);
  color: #d4a373; /* 枯黄墨色 */
  font-size: 3.8rem; /* 稍微放大一点标题 */
  letter-spacing: 0.1em;
  writing-mode: vertical-rl; /* 竖排 */
  line-height: 1;
  text-align: center;
  filter: url(#ink-bleed) drop-shadow(0 0 10px rgba(0,0,0,0.9));
  margin: 0;
  /* 修正由于 letter-spacing 导致的视觉不居中 (底部多出间距) */
  margin-bottom: -0.1em; 
}

.modal-particles {
  position: absolute;
  inset: -20px;
  pointer-events: none;
  overflow: hidden;
}

.gold-dust {
  position: absolute;
  top: -10px;
  width: 3px; height: 3px;
  background: #e8c070;
  border-radius: 50%;
  box-shadow: 0 0 6px #e8c070, 0 0 10px #c8a44e;
  animation: fall-dust linear infinite;
  opacity: 0;
}

@keyframes fall-dust {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  20% { opacity: 0.8; }
  80% { opacity: 0.6; }
  100% { transform: translateY(200px) rotate(180deg); opacity: 0; }
}

/* 令牌按钮 */
.token-btn {
  margin-top: auto;
  position: relative;
  width: 140px;
  height: 50px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 2;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.token-inner {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, #4a3320, #2a1a10);
  clip-path: polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%); /* 六边形令牌/铜钱变形 */
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(200, 164, 78, 0.4); /* 假边框，靠内阴影实现 */
  box-shadow: inset 0 0 10px rgba(0,0,0,0.8), inset 0 0 2px rgba(200, 164, 78, 0.5);
  transition: all 0.5s;
}

.token-text {
  font-family: var(--font-body);
  color: #c8a44e;
  font-size: 1rem;
  letter-spacing: 0.3em;
  text-shadow: 0 1px 2px #000;
  transition: all 0.5s;
}

.token-btn:hover .token-inner {
  background: linear-gradient(to bottom, #5c4028, #382315);
  box-shadow: inset 0 0 15px rgba(0,0,0,0.9), inset 0 0 8px rgba(200, 164, 78, 0.8);
  filter: drop-shadow(0 0 15px rgba(200, 164, 78, 0.4));
  animation: breathe-glow 2s infinite alternate;
}

.token-btn:hover .token-text {
  color: #ffe6a0;
  text-shadow: 0 0 8px rgba(200, 164, 78, 0.8);
}

@keyframes breathe-glow {
  from { filter: drop-shadow(0 0 10px rgba(200, 164, 78, 0.2)); }
  to { filter: drop-shadow(0 0 25px rgba(200, 164, 78, 0.6)); }
}

.btn-bracket {
  color: var(--nuo-gold-30);
  margin: 0 12px;
  font-weight: 300;
  transition: all 0.3s;
}

.enter-btn:hover .btn-bracket {
  color: var(--nuo-gold);
  margin: 0 16px;
}

/* 渐现动画 */
.nuo-fade-enter-active { animation: fade-in-up 1s var(--nuo-ease) forwards; }
.nuo-fade-leave-active { animation: fade-in 0.4s reverse forwards; }

/* ===== 沉浸式转场遮罩 ===== */
.transition-overlay {
  position: fixed;
  inset: 0;
  background-color: #000;
  z-index: 9999;
  pointer-events: none;
  opacity: 0;
  transition: opacity 1s cubic-bezier(0.8, 0, 0.2, 1);
  /* 简单的中心扩散黑屏，模拟被吞噬 */
  clip-path: circle(0% at 50% 50%);
}

.transition-overlay.active {
  opacity: 1;
  clip-path: circle(150% at 50% 50%);
  transition: clip-path 1.2s cubic-bezier(0.8, 0, 0.2, 1), opacity 0.5s;
}

/* ===== 烟雾 & 环境光 ===== */
.smoke-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}
.smoke-particle {
  position: absolute;
  bottom: -50px;
  width: 120px; height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(200,164,78,0.1), transparent 70%);
  animation: rise-smoke 8s linear infinite;
  filter: blur(25px);
}

/* ===== 灰烬与火星 ===== */
.ashes-container {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 150px;
  pointer-events: none;
  z-index: 2;
  overflow: hidden;
  mask-image: linear-gradient(to top, black, transparent);
}

.ash-particle {
  position: absolute;
  width: 3px;
  height: 3px;
  background: #ff5500;
  border-radius: 50%;
  box-shadow: 0 0 4px #ff3300, 0 0 8px #ff9900;
  opacity: 0;
  animation: float-ash 3s ease-in infinite;
}

@keyframes float-ash {
  0% { transform: translateY(0) scale(1); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 0.8; transform: translateY(-80px) translateX(20px) scale(0.5); }
  100% { transform: translateY(-100px) translateX(30px) scale(0); opacity: 0; }
}

.ambient-light {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(220,120,40,0.15), transparent 65%);
  animation: fire-flicker 3s infinite alternate;
  pointer-events: none;
  z-index: 0;
  transition: background 2s var(--nuo-ease);
}
.ambient-light.active {
  background: radial-gradient(circle, rgba(200,164,78,0.2), transparent 65%);
  animation: glow-pulse 3s infinite;
}

/* 全局压暗遮罩 */
.press-darken-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  z-index: 1;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.5s var(--nuo-ease);
}
.press-darken-overlay.active {
  opacity: 1;
}

/* ===== 关键帧动画 ===== */
@keyframes fire-flicker {
  0%, 100% { opacity: 0.8; transform: translate(-50%, -50%) scale(1); }
  20% { opacity: 1; transform: translate(-50%, -50%) scale(1.05); }
  40% { opacity: 0.7; transform: translate(-50%, -50%) scale(0.98); }
  60% { opacity: 0.9; transform: translate(-50%, -50%) scale(1.02); }
  80% { opacity: 0.75; transform: translate(-50%, -50%) scale(0.95); }
}

.token-shape-group {
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.rune-node:hover .token-shape-group {
  transform: translateY(-2px);
  filter: drop-shadow(0 0 15px rgba(200, 164, 78, 0.4));
}
.rune-node:hover .token-path {
  stroke: url(#gold-edge);
}
.rune-node:hover .mask-pattern {
  stroke: #B5452C !important;
  opacity: 1 !important;
  filter: drop-shadow(0 0 6px rgba(255,100,100,0.8)) !important;
}
.rune-node:hover .step-name-text {
  fill: #B5452C !important;
}

.step-desc-group {
  opacity: 0;
  transition: opacity 0.4s;
}
.step-desc-group.visible,
.rune-node:hover .step-desc-group {
  opacity: 1;
}
@keyframes shake-error {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}
.shake-animation {
  animation: shake-error 0.4s;
}
.screen-shake {
  animation: shake-error 0.3s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}
@keyframes pulse-polygon {
  0% { transform: scale(0.85); opacity: 0.6; }
  100% { transform: scale(1.3); opacity: 0; }
}
@keyframes seal-breathe {
  0%, 100% { opacity: 0.2; stroke-opacity: 0.4; }
  50% { opacity: 0.6; stroke-opacity: 0.8; }
}
@keyframes dash-flow {
  to { stroke-dashoffset: -15; }
}
@keyframes star-reveal {
  0% { opacity: 0; transform: scale(0.9) rotate(-5deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}
@keyframes seal-spin {
  to { transform: rotate(360deg); }
}
@keyframes float-hint {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* ===== 新增：咒文边饰与手印 ===== */
.incantation-frame {
  position: relative;
  padding: 24px 40px;
  margin-top: 10px;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.inc-border {
  position: absolute;
  color: rgba(200, 164, 78, 0.25);
  font-family: var(--font-title);
  font-size: 10px;
  letter-spacing: 4px;
  pointer-events: none;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
  filter: blur(0.5px);
}
.inc-top { top: 0; left: 0; right: 0; text-align: center; }
.inc-bottom { bottom: 0; left: 0; right: 0; text-align: center; transform: rotate(180deg); }
.inc-left { top: 0; bottom: 0; left: 0; writing-mode: vertical-rl; text-align: center; letter-spacing: 2px; }
.inc-right { top: 0; bottom: 0; right: 0; writing-mode: vertical-rl; text-align: center; letter-spacing: 2px; transform: rotate(180deg); }

.handprint {
  position: absolute;
  width: 180px;
  height: 200px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120'%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='2.5'/%3E%3C/filter%3E%3Cg fill='%23812416' filter='url(%23b)' opacity='0.7'%3E%3Cellipse cx='50' cy='80' rx='25' ry='22'/%3E%3Cpath d='M25 80 Q5 60 10 40 Q20 50 35 70' stroke='%23812416' stroke-width='11' stroke-linecap='round'/%3E%3Cpath d='M40 70 Q35 30 40 15 Q50 30 50 60' stroke='%23812416' stroke-width='12' stroke-linecap='round'/%3E%3Cpath d='M50 60 Q55 20 60 10 Q65 20 60 60' stroke='%23812416' stroke-width='12' stroke-linecap='round'/%3E%3Cpath d='M60 60 Q75 25 80 20 Q80 30 70 65' stroke='%23812416' stroke-width='11' stroke-linecap='round'/%3E%3Cpath d='M70 70 Q90 40 95 35 Q90 50 75 75' stroke='%23812416' stroke-width='9' stroke-linecap='round'/%3E%3C/g%3E%3C/svg%3E");
  background-size: contain;
  background-repeat: no-repeat;
  mix-blend-mode: multiply;
  pointer-events: none;
  z-index: 10;
  opacity: 0.6;
}
.handprint-tl { top: -30px; left: -30px; transform: rotate(-30deg); }
.handprint-tr { top: -30px; right: -30px; transform: rotate(30deg) scaleX(-1); }
.handprint-bl { bottom: -30px; left: -30px; transform: rotate(-150deg); }
.handprint-br { bottom: -30px; right: -30px; transform: rotate(150deg) scaleX(-1); }

/* ===== 新增：符文粒子特效 ===== */
.rune-particles-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}
.rune-particle {
  position: absolute;
  color: var(--nuo-gold);
  text-shadow: 0 0 5px var(--nuo-gold-30);
  animation: float-up-rune linear infinite;
  font-family: var(--font-title);
}
@keyframes float-up-rune {
  0% { transform: translateY(0) rotate(0deg); opacity: 0; }
  10% { opacity: var(--target-opacity, 0.4); }
  90% { opacity: var(--target-opacity, 0.4); }
  100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
}

@keyframes stamp-press {
  0% { transform: scale(1.5); opacity: 0; filter: blur(4px); }
  60% { transform: scale(0.95); opacity: 1; filter: blur(0px); }
  100% { transform: scale(1); opacity: 1; }
}
.stamp-appear {
  opacity: 0;
  animation: stamp-press 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.3s forwards;
}

/* ===== 响应式 ===== */
@media (max-width: 700px) {
  .ritual-altar { width: 450px; height: 450px; }
  .mask-center { width: 320px; height: 320px; }
  .ritual-title-img { max-width: 350px; }
  .seal-char { font-size: 200px; }
  .shichen-container { right: 140px; } /* 移动端适配时辰位置 */
}
@media (max-width: 480px) {
  .ritual-altar { width: 360px; height: 360px; }
  .mask-center { width: 260px; height: 260px; }
  .ritual-title-img { max-width: 280px; }
  .seal-char { font-size: 160px; }
  .enter-btn { font-size: 1.1rem; padding: 10px 24px; }
  .shichen-container { right: 100px; transform: scale(0.8); transform-origin: top right; }
}
</style>
