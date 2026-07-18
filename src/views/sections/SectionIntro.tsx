import { useState } from 'react';
import { motion } from 'framer-motion';

// 引入章节配图
import overviewIntroImg from '../../assets/overview-intro.jpg';
import overviewOriginsImg from '../../assets/overview-origins.jpg';
import overviewArtImg from '../../assets/overview-art.jpg';
import overviewValueImg from '../../assets/overview-value.jpg';
import dance1Img from '../../assets/dance1.jpg';
import dance2Img from '../../assets/dance2.jpg';
import dance3Img from '../../assets/dance3.jpg';
import dance4Img from '../../assets/dance4.jpg';
import clothing1Img from '../../assets/clothing1.jpg';
import clothing2Img from '../../assets/clothing2.jpg';
import clothing3Img from '../../assets/clothing3.jpg';
import clothing4Img from '../../assets/clothing4.jpg';
import clothing5Img from '../../assets/clothing5.jpg';
import clothing6Img from '../../assets/clothing6.jpg';
import artifact1Img from '../../assets/artifact1.jpg';
import originsBg from '../../assets/origins-bg.png';

export default function SectionIntro({ onClose }: { onClose: () => void }) {
  const [danceIndex, setDanceIndex] = useState(0);
  const danceImages = [dance1Img, dance2Img, dance3Img, dance4Img];
  const [clothingIndex, setClothingIndex] = useState(0);
  // 第三四张照片互换位置 (原顺序: 1, 2, 3, 4, 5, 6 -> 现顺序: 1, 2, 4, 3, 5, 6)
  const clothingImages = [clothing1Img, clothing2Img, clothing4Img, clothing3Img, clothing5Img, clothing6Img];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
      className="fixed inset-0 z-[100] bg-[#0a0a0f] text-[#e9dfc7] overflow-y-auto overflow-x-hidden font-serif"
    >
      {/* 背景图层 */}
      <div 
        className="fixed inset-0 pointer-events-none" 
        style={{ 
          backgroundImage: `url(${originsBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8
        }} 
      />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(45,27,21,0.6)_0%,rgba(10,10,15,0.7)_100%)]" />
      <div className="fixed inset-0 pointer-events-none opacity-20 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}></div>
      
      {/* 顶部导航 */}
      <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent">
        <h2 className="font-title text-[#d8b45a] text-xl tracking-[0.3em]">傩戏总览</h2>
        <button
          onClick={onClose}
          className="relative text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-6 py-2 hover:bg-[#d8b45a]/10 overflow-hidden group"
        >
          <span className="relative z-10">返回五方</span>
          <div className="absolute inset-0 bg-[#d8b45a]/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]" />
        </button>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-32 relative z-10">
        
        {/* 标题区 */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-center mb-32 relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] md:text-[250px] font-title text-[#e9dfc7]/20 pointer-events-none whitespace-nowrap mix-blend-plus-lighter" style={{ textShadow: '0 0 40px rgba(233, 223, 199, 0.2)' }}>
            活化石
          </div>
          <div className="mb-8 flex justify-center items-center gap-6 relative z-10">
            <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#d8b45a]/60" />
            <span className="text-[#d8b45a] text-sm tracking-[0.5em] font-title">上古傩祭文脉 · 千年非遗仪式戏剧</span>
            <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#d8b45a]/60" />
          </div>
          <h1 className="text-5xl md:text-7xl font-title text-[#e6c27a] tracking-[0.1em] drop-shadow-[0_0_30px_rgba(230,194,122,0.3)] relative z-10">
            傩戏 · 中国戏剧的活化石
          </h1>
        </motion.div>

        {/* 01 / 概览 - 左文右图 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-32 flex flex-col md:flex-row items-center gap-12 md:gap-20"
        >
          <div className="w-full md:w-1/2 relative order-2 md:order-1">
            <div className="absolute -left-6 -top-10 text-8xl font-title text-[#d8b45a]/5 pointer-events-none select-none">01</div>
            <h3 className="relative font-title text-3xl text-[#d8b45a] tracking-[0.2em] mb-8 flex items-center">
              <span className="w-1 h-8 bg-[#c23b22] mr-4 block" />
              概览
            </h3>
            <div className="space-y-6 text-[#e9dfc7] text-base md:text-lg leading-loose opacity-90 text-justify relative z-10">
              <p>
                傩戏，是中国现存最古老的祭祀仪式戏剧，源于上古巫傩祭祀，历经三千年演变，完整保留了原始戏剧的艺术形态，被学界誉为“中国戏剧的活化石”。2006年列入国家级非物质文化遗产名录。
              </p>
              <p>
                不同于普通戏曲的舞台表演，傩戏以祭祀为核心、以演艺为载体，承载着古人驱邪祈福、敬天向善的精神信仰，是兼具民俗、宗教、艺术价值的复合型传统文化瑰宝。
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative order-1 md:order-2 group">
            {/* 装饰边框 */}
            <div className="absolute -inset-4 border border-[#d8b45a]/10 transform translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="absolute -inset-4 border border-[#d8b45a]/20 transform -translate-x-2 -translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            <div className="relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#d8b45a] z-10" />
              <img
                src={overviewIntroImg}
                alt="傩戏总览配图"
                className="w-full aspect-[4/3] object-cover filter brightness-90 contrast-110 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </div>
        </motion.div>

        {/* 02 / 文化溯源 - 左图右文 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-32 flex flex-col md:flex-row items-center gap-12 md:gap-20"
        >
          <div className="w-full md:w-1/2 relative group">
            {/* 装饰边框 */}
            <div className="absolute -inset-4 border border-[#d8b45a]/10 transform -translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="absolute -inset-4 border border-[#d8b45a]/20 transform translate-x-2 -translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            <div className="relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#d8b45a] z-10" />
              <img
                src={overviewOriginsImg}
                alt="傩戏文化溯源配图"
                className="w-full aspect-[4/3] object-cover filter brightness-90 contrast-110 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -right-6 -top-10 text-8xl font-title text-[#d8b45a]/5 pointer-events-none select-none text-right w-full">02</div>
            <h3 className="relative font-title text-3xl text-[#d8b45a] tracking-[0.2em] mb-8 flex items-center md:justify-end">
              文化溯源
              <span className="w-1 h-8 bg-[#c23b22] ml-4 block" />
            </h3>
            <div className="space-y-6 text-[#e9dfc7] text-base md:text-lg leading-loose opacity-90 text-justify relative z-10">
              <p>
                傩文化起源于新石器时代的原始巫祭。商周时期正式纳入国家礼制，设立方相氏驱傩大典；汉魏融入歌舞阵法；唐宋走向民间世俗化；明清彻底演变为成熟的傩戏体系。
              </p>
              <p>
                历经千年传承，傩戏至今仍在贵州、安徽、江西、湖南等多地活态延续，是中国极少从未断代的上古戏剧形式。
              </p>
            </div>
          </div>
        </motion.div>

        {/* 03 / 艺术内核 - 左文右图 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-32 flex flex-col md:flex-row items-center gap-12 md:gap-20"
        >
          <div className="w-full md:w-1/2 relative order-2 md:order-1">
            <div className="absolute -left-6 -top-10 text-8xl font-title text-[#d8b45a]/5 pointer-events-none select-none">03</div>
            <h3 className="relative font-title text-3xl text-[#d8b45a] tracking-[0.2em] mb-8 flex items-center">
              <span className="w-1 h-8 bg-[#c23b22] mr-4 block" />
              艺术内核
            </h3>
            <div className="space-y-8 text-[#e9dfc7] text-base md:text-lg leading-loose opacity-90 text-justify relative z-10">
              <div className="relative pl-6">
                <div className="absolute left-0 top-2 w-1.5 h-1.5 bg-[#d8b45a] rotate-45" />
                <p><strong className="text-[#e6c27a] font-title mr-2 tracking-widest text-xl">面具为魂</strong><br/>傩面具是傩戏的核心象征，匠人实木手工雕刻，神态诡谲庄重，色彩寓意分明（红忠、黑猛、白滑），是独一无二的民间工艺美术。</p>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-0 top-2 w-1.5 h-1.5 bg-[#d8b45a] rotate-45" />
                <p><strong className="text-[#e6c27a] font-title mr-2 tracking-widest text-xl">仪式为骨</strong><br/>表演者戴上面具即为“半神半人”，保留上古禹步、罡步等原始舞姿，遵循从请神开坛到送神回山的完整古礼，仪式感极强。</p>
              </div>
              <div className="relative pl-6">
                <div className="absolute left-0 top-2 w-1.5 h-1.5 bg-[#d8b45a] rotate-45" />
                <p><strong className="text-[#e6c27a] font-title mr-2 tracking-widest text-xl">乡土为韵</strong><br/>以牛角号、法鼓、锣钹为主要伴奏，高腔与平腔交织，唱腔源自地方古调，质朴苍凉，保留最原始的民间声乐质感。</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative order-1 md:order-2 group">
            <div className="absolute -inset-4 border border-[#d8b45a]/10 transform translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="absolute -inset-4 border border-[#d8b45a]/20 transform -translate-x-2 -translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            <div className="relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#d8b45a] z-10" />
              <img
                src={overviewArtImg}
                alt="傩戏艺术内核配图"
                className="w-full aspect-[3/4] md:aspect-[4/5] object-cover filter brightness-90 contrast-110 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </div>
        </motion.div>

        {/* 插入：古籍中的傩 (纯文字引语 - 融入暗黑背景的古籍风格) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-32 max-w-4xl mx-auto py-10 relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] border border-[#d8b45a]/20"
          style={{ backgroundColor: '#161311' }}
        >
          {/* 1. 暗金色的绢丝斜纹 */}
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-screen opacity-30"
            style={{ 
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(216,180,90,0.1) 5px, rgba(216,180,90,0.1) 6px)',
              backgroundSize: '8px 8px'
            }} 
          />
          
          {/* 2. 宣纸颗粒噪点 */}
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}
          />

          {/* 3. 边缘做旧与晕染 (使用贴合主题的暗金/褐色渐变) */}
          <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0a0a0f_100%)]" />
          <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-50 bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,137,97,0.3)_0%,transparent_60%)]" />
          <div className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-30 bg-[radial-gradient(ellipse_at_top_left,rgba(139,111,78,0.3)_0%,transparent_50%)]" />

          {/* 4. 内框线 (暗金版框) */}
          <div className="absolute inset-4 border border-[#d8b45a]/20 pointer-events-none" />
          <div className="absolute inset-5 border border-[#d8b45a]/10 pointer-events-none" />

          <h3 className="font-title text-xl text-[#d8b45a] tracking-[0.3em] mb-8 text-center relative z-10 opacity-80" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
            — 典籍所载 —
          </h3>
          <div className="flex flex-col md:flex-row gap-8 px-12 relative z-10">
            <div className="flex-1 relative">
              <span className="absolute -left-6 -top-4 text-4xl text-[#c23b22] opacity-50 font-serif">“</span>
              <p className="text-[#e6c27a] font-title text-xl leading-relaxed tracking-widest mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">乡人傩，<br/>朝服而立于阼阶。</p>
              <p className="text-[#a89987] text-sm tracking-widest font-serif">——《论语·乡党》</p>
            </div>
            {/* 古籍中缝 */}
            <div className="hidden md:flex flex-col items-center justify-center w-8 opacity-30">
              <div className="w-px h-full bg-[#d8b45a]/30" />
            </div>
            <div className="flex-1 relative">
              <span className="absolute -left-6 -top-4 text-4xl text-[#c23b22] opacity-50 font-serif">“</span>
              <p className="text-[#e6c27a] font-title text-xl leading-relaxed tracking-widest mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">先腊一日，大傩，<br/>谓之逐疫。方相氏黄金四目，<br/>蒙熊皮，玄衣朱裳，执戈扬盾。</p>
              <p className="text-[#a89987] text-sm tracking-widest font-serif">——《后汉书·礼仪志》</p>
            </div>
          </div>
        </motion.div>

        {/* 04 / 文化价值 - 左图右文 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-24 flex flex-col md:flex-row items-center gap-12 md:gap-20"
        >
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 border border-[#d8b45a]/10 transform -translate-x-2 translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="absolute -inset-4 border border-[#d8b45a]/20 transform translate-x-2 -translate-y-2 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            <div className="relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#d8b45a] z-10" />
              <img
                src={overviewValueImg}
                alt="傩戏文化价值配图"
                className="w-full aspect-[4/3] object-cover filter brightness-90 contrast-110 group-hover:brightness-105 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -right-6 -top-10 text-8xl font-title text-[#d8b45a]/5 pointer-events-none select-none text-right w-full">04</div>
            <h3 className="relative font-title text-3xl text-[#d8b45a] tracking-[0.2em] mb-8 flex items-center md:justify-end">
              文化价值
              <span className="w-1 h-8 bg-[#c23b22] ml-4 block" />
            </h3>
            <div className="space-y-6 text-[#e9dfc7] text-base md:text-lg leading-loose opacity-90 text-justify relative z-10">
              <p>
                傩戏见证了中国戏曲从“祭祀仪式”到“舞台艺术”的完整演变过程，是戏剧研究的珍贵活态史料。同时它深度融入民间民俗生活，承载着古人敬畏自然、驱恶扬善、祈福向善的精神内核。
              </p>
              <p>
                在当代，傩戏既是古老文明的遗存，也是东方神秘美学的重要代表，拥有极高的艺术价值、民俗价值与传承价值。
              </p>
            </div>
          </div>
        </motion.div>

        {/* 插入：傩之三绝 (三图并排展示) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h3 className="font-title text-3xl text-[#d8b45a] tracking-[0.2em] mb-4">傩之三绝</h3>
            <p className="text-[#a89987] tracking-[0.3em] text-sm">法器 · 服饰 · 舞姿</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 卡片 1：法器 */}
            <div className="group relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_30px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#d8b45a] z-10" />
              <div className="relative aspect-[3/4] overflow-hidden bg-[#1a1512] flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center p-2">
                  <div className="absolute w-[92%] h-[95%] shadow-[0_0_30px_rgba(0,0,0,0.9)] border border-[#d8b45a]/30 bg-[#120f0d] p-1">
                    <img src={artifact1Img} alt="法器" className="w-full h-full object-cover filter brightness-90 contrast-110 border border-[#d8b45a]/10" />
                  </div>
                </div>
              </div>
              <div className="pt-5 pb-4 text-center">
                <h4 className="text-[#e6c27a] font-title text-xl tracking-[0.2em] mb-3">威严法器</h4>
                <p className="text-[#a89987] text-xs tracking-widest leading-loose px-4 text-justify" style={{ textAlignLast: 'center' }}>
                  七星角与师刀等法器是法师沟通神明的信物。牛角号苍凉的吹奏，师刀清脆的铜环撞击声，在岁月包浆中积淀出通天法力，不仅震慑邪祟，更是上古先民敬畏自然的具象表达。
                </p>
              </div>
            </div>

            {/* 卡片 2：服饰 */}
            <div className="group relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_30px_rgba(0,0,0,0.4)] md:translate-y-8">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#d8b45a] z-10" />
              <div 
                className="relative aspect-[3/4] overflow-hidden bg-[#1a1512] flex items-center justify-center cursor-pointer select-none"
                onClick={() => setClothingIndex((prev) => (prev + 1) % clothingImages.length)}
              >
                {/* 中心缩放堆叠 */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {clothingImages.map((img, index) => {
                    const relativeIndex = (index - clothingIndex + clothingImages.length) % clothingImages.length;
                    
                    return (
                      <motion.div
                        key={index}
                        className="absolute w-[92%] h-[95%] shadow-[0_0_30px_rgba(0,0,0,0.9)] border border-[#d8b45a]/30 bg-[#120f0d] p-1"
                        initial={false}
                        animate={{
                          zIndex: clothingImages.length - relativeIndex,
                          // 逐层向右偏移、缩小
                          x: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 15 : (relativeIndex === 2 ? 25 : (relativeIndex === 3 ? 35 : 45))),
                          y: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 5 : (relativeIndex === 2 ? 8 : (relativeIndex === 3 ? 12 : 16))),
                          scale: 1 - relativeIndex * 0.04,
                          // 轻微的旋转增加错落感
                          rotate: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 2 : (relativeIndex === 2 ? -1.5 : (relativeIndex === 3 ? 3 : -2))),
                          opacity: relativeIndex < 4 ? 1 : 0
                        }}
                        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                      >
                        <img src={img} alt={`服饰${index + 1}`} className="w-full h-full object-cover border border-[#d8b45a]/10" />
                        {/* 后面的照片加上暗色遮罩 */}
                        {relativeIndex > 0 && <div className="absolute inset-0 bg-[#0a0a0f]/50 backdrop-blur-[1px]" />}
                      </motion.div>
                    );
                  })}
                </div>
                
                {/* 视觉引导符：提示点击 */}
                <motion.div 
                  className="absolute top-1/2 right-3 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0f]/60 border border-[#d8b45a]/50 flex items-center justify-center text-[#d8b45a] pointer-events-none backdrop-blur-md z-50 shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                  animate={{ x: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </motion.div>
              </div>
              <div className="pt-5 pb-4 text-center">
                <h4 className="text-[#e6c27a] font-title text-xl tracking-[0.2em] mb-3">五色法衣</h4>
                <p className="text-[#a89987] text-xs tracking-widest leading-loose px-4 text-justify" style={{ textAlignLast: 'center' }}>
                  五色法衣是傩戏仪式中神格化的重要载体。从贴身的内衬、象征道巫交融的八卦法衣，到色彩斑斓的五色法裙与繁复的头面装饰，层层穿戴皆有严格规制。这些服饰不仅是古老织绣工艺的结晶，更在斑斓色彩中缝入了敬天法祖、驱邪降福的深邃信仰与神秘美学。
                </p>
              </div>
            </div>

            {/* 卡片 3：动作 */}
            <div className="group relative overflow-hidden bg-[#120f0d] p-2 shadow-[0_0_30px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#d8b45a] z-10" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#d8b45a] z-10" />
              <div 
                className="relative aspect-[3/4] overflow-hidden bg-[#1a1512] flex items-center justify-center cursor-pointer select-none"
                onClick={() => setDanceIndex((prev) => (prev + 1) % danceImages.length)}
              >
                {/* 中心缩放堆叠，不限制外层 overflow，或用 padding 控制 */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {danceImages.map((img, index) => {
                    const relativeIndex = (index - danceIndex + danceImages.length) % danceImages.length;
                    
                    return (
                      <motion.div
                        key={index}
                        className="absolute w-[92%] h-[95%] shadow-[0_0_30px_rgba(0,0,0,0.9)] border border-[#d8b45a]/30 bg-[#120f0d] p-1"
                        initial={false}
                        animate={{
                          zIndex: danceImages.length - relativeIndex,
                          // 逐层向右偏移、缩小
                          x: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 15 : (relativeIndex === 2 ? 25 : 35)),
                          y: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 5 : (relativeIndex === 2 ? 8 : 12)),
                          scale: 1 - relativeIndex * 0.04,
                          // 轻微的旋转增加错落感
                          rotate: relativeIndex === 0 ? 0 : (relativeIndex === 1 ? 2 : (relativeIndex === 2 ? -1.5 : 3)),
                          opacity: relativeIndex < 3 ? 1 : 0
                        }}
                        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                      >
                        <img src={img} alt={`舞姿${index + 1}`} className="w-full h-full object-cover border border-[#d8b45a]/10" />
                        {/* 后面的照片加上暗色遮罩 */}
                        {relativeIndex > 0 && <div className="absolute inset-0 bg-[#0a0a0f]/50 backdrop-blur-[1px]" />}
                      </motion.div>
                    );
                  })}
                </div>
                
                {/* 视觉引导符：提示点击 */}
                <motion.div 
                  className="absolute top-1/2 right-3 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0f]/60 border border-[#d8b45a]/50 flex items-center justify-center text-[#d8b45a] pointer-events-none backdrop-blur-md z-50 shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                  animate={{ x: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </motion.div>
              </div>
              <div className="pt-5 pb-4 text-center">
                <h4 className="text-[#e6c27a] font-title text-xl tracking-[0.2em] mb-3">古拙舞姿</h4>
                <p className="text-[#a89987] text-xs tracking-widest leading-loose px-4 text-justify" style={{ textAlignLast: 'center' }}>
                  傩戏舞姿以上古禹步为核心，踏罡步斗，屈膝沉身，重心下移以接通地气。伴随激烈的鼓点与粗犷的动作，舞者将驱邪逐疫的决绝化作充满原始野性的躯体爆发，举手投足间传递着跨越千年的信仰震撼。
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 结语 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          className="mt-32 pt-24 pb-12 border-t border-[#d8b45a]/20 text-center relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0f] px-6">
            <div className="w-3 h-3 bg-[#c23b22] rotate-45 shadow-[0_0_10px_rgba(194,59,34,0.6)]" />
          </div>
          
          <div className="relative inline-block px-12 md:px-24">
            <span className="absolute -left-4 md:-left-8 top-0 text-6xl md:text-8xl text-[#c23b22] font-serif font-bold opacity-20 leading-none select-none">“</span>
            <div className="text-xl md:text-2xl lg:text-3xl font-title text-[#e6c27a] tracking-[0.4em] drop-shadow-[0_0_15px_rgba(230,194,122,0.2)] flex flex-col gap-6 md:gap-8">
              <p>一傩承千古，一戏纳万象。</p>
              <p>鼓声起落间，</p>
              <p>是跨越三千年的文化沉淀，</p>
              <p>也是生生不息的中华非遗文脉。</p>
            </div>
            <span className="absolute -right-4 md:-right-8 -bottom-8 md:-bottom-12 text-6xl md:text-8xl text-[#c23b22] font-serif font-bold opacity-20 leading-none select-none">”</span>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
