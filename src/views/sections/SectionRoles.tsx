import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import godMaskImg from '../../assets/god_mask.jpg';
import xiongshenMaskImg from '../../assets/xiongshen_mask.jpg';
import shisuMaskImg from '../../assets/shisu_mask.jpg';
import choujiaoMaskImg from '../../assets/choujiao_mask.jpg';
import dongwuMaskImg from '../../assets/dongwu_mask.jpg';
import maskCraftImg from '../../assets/mask_craft.jpg';
import rolesBg from '../../assets/roles-bg.png';

const rolesData = [
  {
    id: 'zhengshen',
    name: '正神',
    func: '善良、正直的神祇，为人间消灾赐福。形象庄重威严，多是慈眉善目的长者。正神在傩仪中代表着秩序与庇佑，是先民对美好生活向往的具象化。其出现往往标志着仪式的核心环节，带有强烈的抚慰人心与祈福纳祥的宗教功能。',
    features: '面容饱满，弯眉大眼，和蔼微笑。色彩多用红、黄、金等暖色，象征光明与神圣。雕刻手法多用圆雕，线条圆润流畅，极少出现锐角和棱角，以展现其宽厚仁慈的神格。',
    reps: '土地公、关公、福星、寿星',
    icon: '⛩️',
    img: godMaskImg,
    detailDesc: '正神在傩坛体系中占据着崇高的地位，是护佑一方、保境安民的核心力量。他们通常被塑造成正气凛然或慈祥温和的形象，代表着人们对风调雨顺、五谷丰登的祈愿。正神的面具雕刻讲究对称与庄重，线条流畅，极少有狰狞之态。在仪式中，正神的出场往往伴随着肃穆的乐曲，信众会向其顶礼膜拜，以求家宅平安、消灾解厄。'
  },
  {
    id: 'xiongshen',
    name: '凶神',
    func: '驱鬼逐疫的主力，勇猛强悍。负责镇邪、斩鬼，是傩仪的核心力量。凶神以恶制恶，以暴制暴，通过展现比妖魔更强大的力量来驱逐邪祟，是傩文化中“驱逐”主题的最直接体现。',
    features: '立眉倒竖，眼球暴突，獠牙外露，头上长角。色彩青、黑、红对比强烈。雕刻手法夸张粗犷，刀法刚健有力，注重面部肌肉的扭曲和骨骼的棱角，以此来凸显其可怖与威慑力。',
    reps: '开山莽将、钟馗、金刚、雷公',
    icon: '👺',
    img: xiongshenMaskImg,
    detailDesc: '凶神是傩戏中最具视觉冲击力的角色，他们肩负着“驱邪逐疫、荡涤妖氛”的重任。为了震慑邪魔，凶神的面具往往极尽夸张之能事：青面獠牙、目若铜铃、额生双角，面目狰狞可怖。在表演中，凶神的动作刚猛有力，步伐大开大合，常伴随激越的锣鼓声和震撼的呐喊，展现出原始而野性的力量美，是古代先民对征服自然与战胜疾病的强烈渴望的具象化。'
  },
  {
    id: 'shisu',
    name: '世俗人物',
    func: '反映人间烟火，是沟通人神的桥梁，常表现生活伦理与幽默。世俗人物的加入使得傩戏从单一的宗教祭祀向民间娱乐演变，他们承载着道德教化、传递生活经验的重要作用。',
    features: '五官写实，表情丰富生动，接近常人面相，有的可表现出喜悦、愁苦等细微情绪。面具不再追求神性，而是注重人性的表达，色彩多接近自然肤色，雕刻细腻，力求形神兼备。',
    reps: '甘生、梅香、孟姜女、刘文龙',
    icon: '👥',
    img: shisuMaskImg,
    detailDesc: '世俗人物是傩戏从纯粹的宗教祭祀向民间戏剧演变的重要标志。这些角色来源于真实的乡村生活，如书生、农夫、村妇等，他们的面具雕刻更为写实，能够细腻地传达喜怒哀乐等人类情感。通过这些角色，傩戏巧妙地将道德教化、伦理纲常融入到生动的故事情节中，使原本神秘严肃的傩仪增添了浓厚的人间烟火气，拉近了神与人的距离。'
  },
  {
    id: 'choujiao',
    name: '丑角',
    func: '插科打诨，制造笑料，调节祭祀的严肃气氛。虽是配角，却最有人缘。丑角通过幽默和自嘲，打破了神与人之间的界限，消解了祭祀的压抑感，体现了民间文化中的狂欢精神。',
    features: '五官扭曲夸张，嘴歪眼斜，面上画有豆腐块或特殊纹路，形象滑稽。面具设计常常打破常规比例，不对称是其最显著的特点。色彩多用黑白对比，以此来突出其滑稽可笑的舞台效果。',
    reps: '歪嘴秦童、撑路狗、唐二',
    icon: '🤡',
    img: choujiaoMaskImg,
    detailDesc: '丑角在傩戏舞台上扮演着不可或缺的“调滑剂”角色。他们的面具造型滑稽怪异，常常打破常规的五官比例，甚至故意设计成歪嘴斜眼。丑角在表演时不受严格的程式限制，动作诙谐跳跃，常常通过即兴的插科打诨、幽默对白甚至与观众的互动，来调节漫长祭祀过程中的沉闷气氛。他们不仅带来了欢笑，也体现了民间文化中乐观豁达、消解神圣权威的狂欢精神。'
  },
  {
    id: 'dongwu',
    name: '动物神灵',
    func: '代表自然力量或图腾崇拜，常出现在开山、扫荡等仪式中。动物神灵是万物有灵观念的遗存，先民借由模仿动物的姿态，期望获得其超自然的力量来对抗未知的灾厄。',
    features: '直接模仿动物形态，造型具象或半人半兽，极具原始神秘感。面具雕刻既有写实的动物特征（如毛发、犄角），又融入了神圣的图腾元素，色彩多以黑、红、白等原色为主，充满野性。',
    reps: '牛头马面、老虎、猴子、龙',
    icon: '🐉',
    img: dongwuMaskImg,
    detailDesc: '动物神灵保留了最古老的万物有灵和图腾崇拜的印记。在早期的傩仪中，先民们通过模仿猛兽的姿态来获得其强大的力量，以驱赶疫鬼。这些面具或写实或抽象，有的甚至是半人半兽的造型，充满了原始的神秘色彩。在具体的仪式环节（如“开山”、“扫荡”）中，动物神灵往往作为开路先锋或镇守神兽出现，其狂野的舞蹈展现了人类与自然力量的深刻联系。'
  }
];

export default function SectionRoles({ onClose }: { onClose: () => void }) {
  const [selectedRole, setSelectedRole] = useState<typeof rolesData[0] | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[#0a0a0f] text-[#e9dfc7] overflow-y-auto font-serif"
    >
      {/* 背景图层 */}
      <div 
        className="fixed inset-0 pointer-events-none" 
        style={{ 
          backgroundImage: `url(${rolesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8
        }} 
      />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(45,27,21,0.6)_0%,rgba(10,10,15,0.7)_100%)]" />
      <div className="fixed inset-0 pointer-events-none opacity-20 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}></div>

      <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent">
        <h2 className="font-title text-[#d8b45a] text-2xl tracking-[0.3em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">千面神灵 · 角色分类</h2>
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-4 py-2 hover:bg-[#d8b45a]/10 backdrop-blur-sm"
          >
            返回五方
          </button>
        </div>
      </div>

      <div className="pt-32 pb-16 px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 relative">
          <div className="flex flex-col items-center justify-center gap-8 mb-12 relative z-20 py-10">
            <div className="flex items-center gap-6">
              <span className="w-24 h-[2px] bg-gradient-to-r from-transparent to-[#c23b22] opacity-70" />
              <motion.p 
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#d8b45a] via-[#ffffff] to-[#d8b45a] bg-[length:200%_auto] tracking-[0.3em] text-2xl md:text-4xl font-title drop-shadow-[0_0_10px_rgba(216,180,90,0.5)] hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(216,180,90,0.8)] transition-all duration-700 cursor-default"
              >
                揭开千姿百态面具背后的神圣与世俗世界
              </motion.p>
              <span className="w-24 h-[2px] bg-gradient-to-l from-transparent to-[#c23b22] opacity-70" />
            </div>
            <motion.p 
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              className="text-[#e9dfc7] tracking-[0.3em] text-lg md:text-2xl font-title flex items-center gap-6 opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] cursor-default transition-all duration-700"
            >
              <span className="text-[#c23b22] text-4xl md:text-5xl font-serif drop-shadow-[0_0_10px_rgba(194,59,34,0.6)] animate-pulse">“</span>
              从慈祥正神到狞厉凶神，每一面皆是信仰与人性的折射
              <span className="text-[#c23b22] text-4xl md:text-5xl font-serif drop-shadow-[0_0_10px_rgba(194,59,34,0.6)] animate-pulse">”</span>
            </motion.p>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl pointer-events-none select-none opacity-[0.35] z-10 flex justify-center gap-2 md:gap-6 mix-blend-plus-lighter">
             {"千面神灵 信仰折射".split('').map((char, index) => (
               <span 
                 key={index} 
                 className={`text-[#d8b45a] font-title text-5xl md:text-8xl tracking-widest ${index % 2 === 0 ? '-translate-y-4 md:-translate-y-8 rotate-[-4deg]' : 'translate-y-4 md:translate-y-8 rotate-[4deg]'} ${char === ' ' ? 'w-4 md:w-8' : ''} inline-block transform drop-shadow-[0_0_15px_rgba(216,180,90,0.8)] transition-transform duration-1000`}
               >
                 {char}
               </span>
             ))}
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl pointer-events-none select-none opacity-[0.25] z-0 flex justify-center gap-2 md:gap-6 mix-blend-plus-lighter blur-[2px]">
             {"千面神灵 信仰折射".split('').map((char, index) => (
               <span 
                 key={index} 
                 className={`text-[#c23b22] font-title text-6xl md:text-9xl tracking-widest ${index % 2 === 0 ? '-translate-y-2 md:-translate-y-4 rotate-[-6deg]' : 'translate-y-2 md:translate-y-4 rotate-[6deg]'} ${char === ' ' ? 'w-4 md:w-8' : ''} inline-block transform -scale-y-100 translate-y-16`}
               >
                 {char}
               </span>
             ))}
          </div>
        </div>

        {/* 卡片画廊 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {rolesData.map((role) => (
            <motion.div
              key={role.id}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedRole(role)}
              className="relative border border-[#d8b45a]/20 bg-black/40 backdrop-blur-sm hover:border-[#d8b45a]/60 cursor-pointer overflow-hidden group transition-all"
              style={{ minHeight: '360px' }}
            >
              {/* 照片直接作为底图 (仅正神有照片时) */}
              {role.img && (
                <div className="absolute inset-0 z-0">
                  <img src={role.img} alt={role.name} className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e12] via-[#0f0e12]/40 to-transparent" />
                </div>
              )}

              <div className="relative z-10 h-full flex flex-col px-6 pt-6 pb-2">
                <div className="flex-1 flex flex-col justify-end pt-40">
                  {!role.img ? (
                    <div className="flex flex-col items-center text-center">
                      <h3 className="font-title tracking-[0.2em] text-xl text-[#d8b45a] group-hover:text-[#e6c27a] transition-all mb-4">
                        {role.name}
                      </h3>
                      <p className="text-[#a89987] text-xs leading-relaxed line-clamp-3 text-center">
                        {role.func}
                      </p>
                    </div>
                  ) : (
                    <div className="w-full text-center">
                      <h3 className="font-title tracking-[0.2em] text-2xl text-[#d8b45a] group-hover:text-[#e6c27a] transition-colors drop-shadow-md mb-4">
                        {role.name}
                      </h3>
                      <p className="text-[#e9dfc7] text-xs leading-relaxed line-clamp-3 mb-2 drop-shadow-md text-center">
                        {role.func}
                      </p>
                    </div>
                  )}
                </div>
                
                {/* 引导点击的提示 (放置于右下角) */}
                <div className="absolute bottom-2 right-4 flex items-center gap-1 text-[#c23b22] text-[10px] font-title tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 bg-[#0f0e12]/80 px-2 py-1 border border-[#c23b22]/30">
                  <span>点击探秘</span>
                  <span className="text-[10px] leading-none mb-[2px]">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 面具工艺解构 (替换了原有的角色关系阵法) */}
        <div className="mt-24 border border-[#d8b45a]/20 p-12 md:p-16 relative overflow-hidden bg-[#0f0e12]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(216,180,90,0.05)_0%,transparent_70%)] pointer-events-none" />
          
          <h3 className="text-center font-title text-2xl text-[#d8b45a] mb-4 tracking-[0.3em] relative z-10 drop-shadow-[0_0_8px_rgba(216,180,90,0.5)]">神面雕琢 · 鬼斧神工</h3>
          <p className="text-center text-[#a89987] tracking-[0.2em] text-sm mb-16 max-w-2xl mx-auto">
            “半人半神，亦鬼亦仙”。一面傩面具的诞生，需历经选材、粗坯、精雕、彩绘等多道工序，每一刀都凝聚着匠人对神灵的敬畏。
          </p>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 max-w-6xl mx-auto relative z-10">
            
            {/* 左侧：工艺步骤 1-3 */}
            <div className="w-full lg:w-1/3 flex flex-col gap-10">
              {[
                { step: '01', title: '择木斋戒', desc: '选材极为讲究，多用质地轻盈、不易开裂的白杨、柳木或香樟。动刀前，匠人需净手焚香、斋戒沐浴，以示对神灵的敬畏。' },
                { step: '02', title: '粗坯定格', desc: '依照祖传口诀与图谱，用大斧劈出面具的基本轮廓。按“三停五眼”定下五官基准：凶神重眉眼，正神重脸颊。' },
                { step: '03', title: '镂空精雕', desc: '换用数十种形制各异的刻刀，深挖眼窝、凸显颧骨、细刻发丝。刀法要求“稳、准、狠”，追求“远看有神，近看有形”。' },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex gap-6 group cursor-default"
                >
                  <div className="text-4xl font-title text-[#c23b22]/30 group-hover:text-[#c23b22]/80 transition-colors">{item.step}</div>
                  <div>
                    <h4 className="text-[#d8b45a] font-title text-lg tracking-[0.2em] mb-2">{item.title}</h4>
                    <p className="text-[#a89987] text-xs leading-relaxed text-justify">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 中间：面具核心展示 (利用新的图片) */}
            <div className="w-full lg:w-1/3 flex justify-center relative my-8 lg:my-0">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-72 h-96 border-2 border-[#d8b45a]/30 p-2 bg-[#151210] shadow-[0_0_30px_rgba(216,180,90,0.15)] group"
              >
                <img src={maskCraftImg} alt="雕刻工艺" className="w-full h-full object-cover grayscale-[20%] contrast-110 group-hover:grayscale-0 transition-all duration-700" />
                
                {/* 扫描线特效 */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-30">
                  <div className="w-full h-[2px] bg-[#d8b45a]/50 shadow-[0_0_8px_#d8b45a] absolute animate-[scan_3s_linear_infinite]" />
                </div>
              </motion.div>
              
              {/* 背景装饰光环 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border border-[#c23b22]/20 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#d8b45a]/10 rounded-full animate-[spin_30s_linear_infinite_reverse] border-dashed" />
            </div>

            {/* 右侧：工艺步骤 4-6 */}
            <div className="w-full lg:w-1/3 flex flex-col gap-10">
              {[
                { step: '04', title: '打磨刮灰', desc: '用砂纸或锉刀将木胎表面打磨光滑，随后反复涂抹由猪血与老灰调和而成的底灰，填平缝隙，以防开裂和虫蛀。' },
                { step: '05', title: '敷彩描金', desc: '依据角色神格施以重彩：朱赤表忠勇，玄黑表威严，青绿表狞厉。用极细的画笔勾勒脸谱纹路，并在关键处点缀泥金。' },
                { step: '06', title: '开光点眼', desc: '这是最神圣的最后一步。由掌坛师法执笔，取雄鸡血点染面具的双眼，赋予其真正的“神灵之气”，自此面具方成法器。' },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: -10 }}
                  className="flex gap-6 group cursor-default flex-row-reverse lg:flex-row"
                >
                  <div className="text-4xl font-title text-[#c23b22]/30 group-hover:text-[#c23b22]/80 transition-colors">{item.step}</div>
                  <div className="text-right lg:text-left">
                    <h4 className="text-[#d8b45a] font-title text-lg tracking-[0.2em] mb-2">{item.title}</h4>
                    <p className="text-[#a89987] text-xs leading-relaxed text-justify">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>

      <AnimatePresence>
        {selectedRole && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedRole(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0f0e12] border border-[#d8b45a]/30 border-t-4 border-t-[#c23b22] p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute top-6 right-6 w-12 h-12 border border-[#d8b45a]/20 text-[#a89987] hover:text-[#e6c27a] hover:border-[#e6c27a] flex items-center justify-center transition-all bg-[#151210] text-xl"
              >
                ✕
              </button>

              <div className="flex flex-col md:flex-row gap-10 items-start mb-10">
                {selectedRole.img ? (
                  <div 
                    className="shrink-0 w-48 h-64 border border-[#d8b45a]/30 p-2 bg-[#151210] cursor-pointer relative group"
                    onClick={() => setPreviewImage(selectedRole.img)}
                  >
                    <img src={selectedRole.img} alt={selectedRole.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[#e6c27a] font-title tracking-[0.2em] border border-[#e6c27a]/50 px-3 py-1 text-sm bg-black/50">点击查看</span>
                    </div>
                  </div>
                ) : (
                  <div className="shrink-0 w-48 h-64 border border-[#d8b45a]/30 bg-[#151210] flex items-center justify-center">
                    <span className="text-8xl">{selectedRole.icon}</span>
                  </div>
                )}
                
                <div>
                  <h3 className="text-4xl font-title text-[#e6c27a] mb-6 tracking-[0.2em]">{selectedRole.name}</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <span className="shrink-0 text-[#c23b22] text-sm font-bold tracking-[0.2em] mt-1">职能</span>
                      <p className="text-[#e9dfc7] text-base leading-relaxed">{selectedRole.func}</p>
                    </div>
                    <div className="flex items-start gap-4">
                      <span className="shrink-0 text-[#c23b22] text-sm font-bold tracking-[0.2em] mt-1">特征</span>
                      <p className="text-[#e9dfc7] text-base leading-relaxed">{selectedRole.features}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#d8b45a]/30 to-transparent mb-10" />

              <div className="mb-10">
                <h4 className="text-[#d8b45a] font-title text-xl mb-5 tracking-[0.1em] border-l-4 border-[#d8b45a] pl-4">神格与文化内涵</h4>
                <p className="text-[#a89987] text-base leading-[2.2] text-justify">
                  {selectedRole.detailDesc}
                </p>
              </div>

              <div className="bg-[#151210] p-6 border border-[#d8b45a]/10 flex items-center gap-6">
                <span className="text-[#a89987] text-sm tracking-[0.2em]">代表人物</span>
                <span className="text-[#e6c27a] font-title tracking-[0.1em] text-lg">{selectedRole.reps}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {previewImage && (
          <div 
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95 backdrop-blur-md cursor-zoom-out p-4" 
            onClick={() => setPreviewImage(null)}
          >
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-6 right-6 w-12 h-12 border border-[#d8b45a]/20 text-[#a89987] hover:text-[#e6c27a] hover:border-[#e6c27a] flex items-center justify-center transition-all bg-[#151210] text-xl z-10"
            >
              ✕
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              src={previewImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] object-contain border border-[#d8b45a]/20 shadow-[0_0_50px_rgba(216,180,90,0.15)]"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
