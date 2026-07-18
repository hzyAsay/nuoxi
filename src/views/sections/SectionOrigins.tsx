import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import mapImg from '../../assets/map-v2.png';
import originsBg from '../../assets/origins-bg-new.png';

const originsData = [
  {
    id: 'wuan',
    name: '河北武安',
    title: '气势恢宏的赛戏',
    tags: ['军傩遗风', '规模宏大', '面具狰狞'],
    desc: '保留了古代军傩驱鬼的雄壮气势，演出常与迎神赛社活动结合，角色众多，场面壮观，面具造型威武狞厉。',
    history: '武安傩戏（赛戏）历史悠久，起源于商周时期的祭祀仪式，后融入军傩元素，在明清时期达到鼎盛。它承载着冀南地区人民祈丰祛疫的朴素愿望。',
    features: '面具雕刻夸张，多以黑、红、白为主色调，线条粗犷。表演时伴以激越的鼓乐，步伐沉稳有力，极具北方汉子粗犷豪迈的气质。',
    status: '2006年被列入第一批国家级非物质文化遗产名录。如今主要在春节、元宵节等传统节日以及特定祭祀活动中由当地民间班社演出。',
    repertoire: '《捉黄鬼》、《吊黑虎》',
    x: 'calc(64% + 1.8cm)', y: 'calc(40% + 1.1cm)', // 河北武安（右移1.8cm，下移1.1cm）
    stats: { 巫术性: 60, 戏剧性: 70, 宗族性: 50, 动作性: 85 }
  },
  {
    id: 'chizhou',
    name: '安徽池州',
    title: '宗族傩的活化石',
    tags: ['无职业班社', '宗族传承', '沿袭古制'],
    desc: '以“社”为单位，由各宗族按房头轮流操办，保持着“起圣”、“请神”、“摆位”、“送神”等完整仪轨，风格古朴刚健，绝少雕饰。',
    history: '池州傩戏起源于明朝嘉靖年间，深受徽州宗族文化影响。它不仅仅是一种戏剧表演，更是维系当地宗族血缘纽带、强化乡村秩序的重要精神纽带。',
    features: '表演不设舞台，多在祠堂或村落空地进行。面具多采用香樟木雕刻，造型生动逼真。唱腔古朴，以徒歌为主，不用管弦伴奏，仅用锣鼓击节。',
    status: '作为“中国傩戏之乡”，池州傩戏在民间保持着旺盛的生命力，每年春祭秋报之时，各村落仍会举行盛大的傩仪活动。',
    repertoire: '《刘文龙赶考》、《孟姜女》、《章文显》',
    x: 'calc(75% + 0.7cm)', y: 'calc(58% + 0.8cm)', // 安徽（再右移0.3cm，之前下移1.3cm，现上移0.5cm即下移0.8cm）
    stats: { 巫术性: 40, 戏剧性: 80, 宗族性: 100, 动作性: 60 }
  },
  {
    id: 'nanfeng',
    name: '江西南丰',
    title: '百傩之乡的跳傩',
    tags: ['俗称“跳傩”', '傩班林立', '节目丰富'],
    desc: '全县有百余个傩班，风格既保留古傩简劲的肢体韵律，又吸收了武术和戏曲身段，有“中国古代舞蹈活化石”之称。',
    history: '南丰跳傩始于汉，盛于明清。历经两千多年传承，融合了道教文化、民间信仰和民间艺术，形成了独具特色的赣派傩舞体系。',
    features: '动作古朴粗犷，刚健有力。面具种类繁多，神态各异。表演形式多样，既有单人独舞，也有双人对舞和群舞，常伴随具有地方特色的傩歌。',
    status: '南丰县被文化部命名为“中国民间艺术（傩舞）之乡”，跳傩已成为当地重要的文化名片，并在积极进行数字化保护与传承。',
    repertoire: '《开山》、《纸钱》、《雷公》、《钟馗醉酒》',
    x: 'calc(70% + 1.3cm)', y: 'calc(68% + 1.1cm)', // 江西（向右移0.3cm，之前上移0.3cm为2.1cm，现再上移1cm为1.1cm）
    stats: { 巫术性: 50, 戏剧性: 60, 宗族性: 80, 动作性: 90 }
  },
  {
    id: 'xinhuang',
    name: '湖南新晃',
    title: '侗族傩戏“咚咚推”',
    tags: ['侗语演唱', '锣鼓伴舞', '三角形走位'],
    desc: '演出全程用侗语，所有角色上场后均在锣鼓声中踩着“三角形”线路反复跳跃，动作古朴，具有鲜明的民族和地域特色。',
    history: '新晃“咚咚推”是侗族先民在长期农耕生活中创造的原始戏剧，起源可追溯至明代，保留了大量早期人类祈求生存、繁衍的原始信仰信息。',
    features: '其最大特色在于独特的“三角形”走位（踩八卦），寓意生生不息。演出完全依赖打击乐伴奏，演员需佩戴木雕面具，用侗语演唱古老的傩辞。',
    status: '由于受语言限制及现代文化冲击，传承面临一定挑战。目前主要集中在部分侗族村寨，由老一辈傩师口传心授，正努力培养年轻传承人。',
    repertoire: '《跳土地》、《天府掳瘟》',
    x: 'calc(62% + 1.3cm)', y: 'calc(68% + 0.8cm)', // 湖南新晃（向右移0.5cm，之前右移0.8cm现1.3cm；向上移1cm，之前下移1.8cm现0.8cm）
    stats: { 巫术性: 70, 戏剧性: 40, 宗族性: 60, 动作性: 80 }
  },
  {
    id: 'dejiang',
    name: '贵州德江',
    title: '巫傩一体的傩堂戏',
    tags: ['冲傩还愿', '坛班师承', '法事与戏剧交织'],
    desc: '“一傩冲百鬼，一愿了千神”。由掌坛师带领的坛班在事主家中堂屋演出，演出分“开坛、开洞、闭坛”三阶段，充满神秘巫风。',
    history: '德江傩堂戏源于古蜀巴人的祭祀习俗，后与道教、佛教文化相互渗透，形成了独特的“巫傩合一”形态，是研究中国西南少数民族宗教史的活资料。',
    features: '法事仪式与戏剧表演紧密结合，面具色彩鲜艳，造型诡谲。表演中常伴有上刀梯、下火海等惊险绝技，充满神秘的巫术色彩与强烈的视觉冲击。',
    status: '作为“傩戏之乡”，德江县在保护傩文化方面做了大量工作，傩堂戏不仅在民间传承，也开始走向舞台，向世人展示其独特魅力。',
    repertoire: '开红山、上刀梯、下火海（法事）',
    x: 'calc(55% + 1cm)', y: 'calc(72% + 0.8cm)', // 贵州德江（向右移1cm；向上移1cm，之前下移1.8cm现0.8cm）
    stats: { 巫术性: 90, 戏剧性: 50, 宗族性: 30, 动作性: 70 }
  },
  {
    id: 'zhaotong',
    name: '云南昭通',
    title: '多元交融的端公戏',
    tags: ['汉彝交融', '道教色彩浓', '法事程式化'],
    desc: '是汉族端公（巫师）文化与当地彝族信仰交融的产物，法事仪式严格依据科仪本进行，同时又演化出生动的小戏，是文化交融的活态样本。',
    history: '昭通端公戏形成于清代中叶，随着湖广填四川等移民浪潮传入，与当地彝族、苗族等少数民族的原始巫教相互碰撞融合，逐渐本土化。',
    features: '融法事、杂技、戏曲于一炉。面具多用牛皮或纸板制作，绘画风格独特。唱腔融合了四川清音、山歌等民间音乐，具有浓郁的西南地方色彩。',
    status: '目前主要散布在乌蒙山区，许多科仪本和面具被妥善保存。近年来，当地政府积极组织端公戏展演，以促进这一珍贵文化遗产的活态传承。',
    repertoire: '各类法事与端公小戏',
    x: 'calc(45% + 1cm)', y: 'calc(75% + 1.3cm)', // 云南昭通（向右移1cm，之前无右移；向上移1cm，之前下移2.3cm现1.3cm）
    stats: { 巫术性: 95, 戏剧性: 40, 宗族性: 20, 动作性: 50 }
  }
];

export default function SectionOrigins({ onClose }: { onClose: () => void }) {
  const [activeId, setActiveId] = useState<string>(originsData[0].id);

  const activeData = originsData.find(d => d.id === activeId)!;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0f0e12] text-[#e9dfc7] overflow-hidden font-serif flex flex-col"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {/* 背景图移动到最外层 */}
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `url(${originsBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.25
          }} 
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col h-full"
      >
        <div className="flex-none p-6 flex justify-between items-center z-50">
          <h2 className="font-title text-[#d8b45a] text-xl tracking-[0.3em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">寻根之旅 · 发源流派</h2>
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-4 py-2 hover:bg-[#d8b45a]/10 backdrop-blur-sm"
            >
              返回五方
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
          {/* 左侧：意象化地图与分布点 */}
        <div className="w-full md:w-1/2 relative flex items-center justify-center p-0">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
          
          {/* 将 max-w-lg 放大为 w-full，h-full，让地图尽可能占满左侧容器 */}
          <div className="absolute w-[70%] h-[70%] md:w-[90%] md:h-[90%] flex items-center justify-center translate-x-[calc(5%-1.9cm)] md:translate-x-[calc(10%-1.9cm)] translate-y-[5%]">
            {/* 真实地图图片 - SVG作为组件或使用img标签 */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
              <img src={mapImg} alt="流派分布地图" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(216,180,90,0.2)]" />
            </div>
            
            {/* 增加一个内部相对容器来做精确的百分比定位，覆盖在地图图片的实际有效内容上 */}
            <div className="relative w-full h-full">
              {originsData.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-10"
                  style={{ left: loc.x, top: loc.y }}
                >
                  <div className="relative flex items-center justify-center w-10 h-10">
                    {/* 外部框 */}
                    <div className={`absolute border transition-all duration-500 ${
                      activeId === loc.id 
                        ? 'w-10 h-10 border-[#e6c27a] shadow-[0_0_15px_rgba(230,194,122,0.3)] rotate-45 scale-100 opacity-100' 
                        : 'w-8 h-8 border-[#d8b45a]/20 rotate-0 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 group-hover:border-[#d8b45a]/60'
                    }`} style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }} />
                    
                    {/* 核心方块 */}
                    <div className={`relative w-5 h-5 flex items-center justify-center rotate-45 border transition-all duration-500 ${
                      activeId === loc.id
                        ? 'bg-[#c23b22] border-[#e6c27a] shadow-[0_0_20px_rgba(194,59,34,0.8)] scale-110'
                        : 'bg-[#151210] border-[#d8b45a]/60 group-hover:bg-[#c23b22]/40'
                    }`} style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }}>
                      {/* 中心点 */}
                      <div className={`w-1.5 h-1.5 bg-[#e6c27a] transition-opacity duration-300 ${
                        activeId === loc.id ? 'opacity-100' : 'opacity-0'
                      }`} />
                    </div>
                  </div>
                  
                  {/* 文本标签 */}
                  <div className={`mt-2 px-3 py-1 border transition-all duration-500 ${
                    activeId === loc.id 
                      ? 'bg-[#151210]/90 border-[#e6c27a]/60 translate-y-0 opacity-100 shadow-[0_0_10px_rgba(0,0,0,0.8)]' 
                      : 'bg-[#0a0a0f]/60 border-transparent translate-y-0 opacity-80 group-hover:opacity-100 group-hover:border-[#d8b45a]/30'
                  }`} style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }}>
                    <span className={`font-title tracking-[0.1em] text-sm whitespace-nowrap ${
                      activeId === loc.id 
                        ? 'text-[#e6c27a] drop-shadow-[0_0_5px_rgba(230,194,122,0.5)]' 
                        : 'text-[#a89987] group-hover:text-[#d8b45a]'
                    }`}>
                      {loc.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：详情面板 */}
        <div className="w-full md:w-1/2 p-8 md:py-16 md:pl-16 md:pr-[1cm] flex flex-col justify-center overflow-y-auto bg-[#0a0a0f]/30 backdrop-blur-md relative z-10 border-l border-[#d8b45a]/10 shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <div className="mb-6">
                <h3 className="text-4xl font-title text-[#e6c27a] mb-2 tracking-[0.15em]">{activeData.name}</h3>
                <p className="text-xl text-[#c23b22] font-title tracking-[0.2em]">{activeData.title}</p>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                {activeData.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 border border-[#d8b45a]/30 text-[#d8b45a] text-xs tracking-[0.1em]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* 核心概述 */}
              <p className="text-[#e9dfc7] leading-relaxed mb-6 text-justify opacity-90">
                {activeData.desc}
              </p>

              {/* 详细版块（历史、特色、现状） */}
              <div className="space-y-4 mb-6 text-sm">
                <div className="pl-4 border-l-2 border-[#c23b22]/70">
                  <h4 className="text-[#d8b45a] font-title tracking-[0.1em] mb-1">历史渊源</h4>
                  <p className="text-[#a89987] leading-relaxed text-justify">{activeData.history}</p>
                </div>
                <div className="pl-4 border-l-2 border-[#d8b45a]/70">
                  <h4 className="text-[#d8b45a] font-title tracking-[0.1em] mb-1">艺术特色</h4>
                  <p className="text-[#a89987] leading-relaxed text-justify">{activeData.features}</p>
                </div>
                <div className="pl-4 border-l-2 border-[#5a6b5d]/70">
                  <h4 className="text-[#d8b45a] font-title tracking-[0.1em] mb-1">传承现状</h4>
                  <p className="text-[#a89987] leading-relaxed text-justify">{activeData.status}</p>
                </div>
              </div>

              <div className="mb-8 p-4 border border-[#d8b45a]/10 bg-[#d8b45a]/5 backdrop-blur-sm rounded-sm">
                <span className="text-[#a89987] text-sm mb-2 block tracking-[0.1em]">代表剧目/绝技：</span>
                <span className="text-[#e6c27a] font-title tracking-[0.1em]">{activeData.repertoire}</span>
              </div>

              {/* 简易属性条 */}
              <div className="space-y-4">
                <span className="text-[#a89987] text-sm tracking-[0.1em] block mb-4">流派特征分析：</span>
                {Object.entries(activeData.stats).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-4">
                    <span className="w-16 text-xs text-[#d8b45a] tracking-[0.2em]">{key}</span>
                    <div className="flex-1 h-1 bg-[#1a1308] relative">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${val}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#c23b22] to-[#e6c27a]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
    </div>
  );
}
