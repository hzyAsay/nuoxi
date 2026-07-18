import React, { useEffect, useRef, useState, memo } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import customBg from '../assets/custom-bg.png';
import titleImg from '../assets/title-new.png';
import SectionIntro from './sections/SectionIntro';
import SectionOrigins from './sections/SectionOrigins';
import SectionRoles from './sections/SectionRoles';
import SectionDrama from './sections/SectionDrama';
import SectionInheritors from './sections/SectionInheritors';

const tokensData = [
  { id: 'intro', direction: '中', title: '傩戏总叙', subtitle: '傩戏总览', desc: '中国最古老的祭祀仪式剧\n被誉为“中国戏剧的活化石”', tags: ['活化石', '祭祀'], icon: '🛡️', x: '15%', y: '60%', rotation: -15, textRotation: 0, themeColor: '#2D1B15' }, // 深褐色
  { id: 'roles', direction: '北', title: '千面神灵', subtitle: '角色分类', desc: '开山判官、土地小鬼\n每一面面具都是神灵化身', tags: ['判官', '小鬼'], icon: '🎭', x: '32%', y: '73%', rotation: -7.5, textRotation: 0, themeColor: '#122B22' }, // 墨绿
  { id: 'drama', direction: '东', title: '古戏流芳', subtitle: '傩戏戏剧', desc: '探索地戏、目连戏等形式\n见证驱疫仪式的艺术衍变', tags: ['地戏', '目连戏'], icon: '🥁', x: '50%', y: '78%', rotation: 0, textRotation: 0, themeColor: '#4A1510' }, // 朱砂红
  { id: 'origins', direction: '南', title: '寻根之旅', subtitle: '发源流派', desc: '贵州·江西·安徽·湖南\n跨越千年的流派探寻', tags: ['流派', '地图'], icon: '🧭', x: '68%', y: '73%', rotation: 7.5, textRotation: 0, themeColor: '#3D2B12' }, // 赭石/暗土黄
  { id: 'inheritors', direction: '西', title: '匠心不灭', subtitle: '传承影像', desc: '镜头记录老一辈傩师唱腔\n感受岁月坚守的非遗力量', tags: ['老傩师', '唱腔'], icon: '📽️', x: '85%', y: '60%', rotation: 15, textRotation: 0, themeColor: '#16181C' }, // 炭黑
];

const TokenIcon = ({ id }: { id: string }) => {
  // 极简线描图标，统一使用 currentColor (古铜金)，无填充，线条统一 1.2px
  switch (id) {
    case 'intro': // 面具 (极简线条)
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M12 2c-4 0-7 3-7 7v4c0 4 3 7 7 7s7-3 7-7V9c0-4-3-7-7-7z" /><path d="M9 10h.01M15 10h.01" /><path d="M12 14v2" /><path d="M10 18h4" /></svg>;
    case 'drama': // 锣鼓
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><circle cx="12" cy="12" r="8" /><path d="M4.5 9.5L2 8" /><path d="M19.5 9.5L22 8" /><path d="M12 4v4" /><path d="M12 16v4" /><circle cx="12" cy="12" r="3" /></svg>;
    case 'roles': // 神灵/判官 (双角面具)
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M7 8l-3-4 2 6" /><path d="M17 8l3-4-2 6" /><path d="M5 12c0 4.4 3.1 8 7 8s7-3.6 7-8-3.1-6-7-6-7 1.6-7 6z" /><path d="M9 13h.01M15 13h.01M12 16v2" /></svg>;
    case 'origins': // 地图剪影/山川
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M3 18l6-4 6 4 6-4v-10l-6 4-6-4-6 4v10z" /><path d="M9 14v-10" /><path d="M15 18v-10" /></svg>;
    case 'inheritors': // 卷轴与刻刀
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M14 4h6v14h-6" /><path d="M4 4h6v14H4z" /><path d="M10 4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" /><path d="M14 4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2" /><path d="M12 2v20" /></svg>;
    default: return null;
  }
};

// 令牌外形，稍微减小切角，配合微圆角效果
const tokenClipPath = 'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)';
const tokenClipPathInner = 'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)';
const tokenClipPathContent = 'polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)';


// 令牌小角花 (云雷纹)
const TokenCornerDecor = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const getStyle = () => {
    switch (position) {
      case 'tl': return 'top-1 left-1';
      case 'tr': return 'top-1 right-1 rotate-90';
      case 'br': return 'bottom-1 right-1 rotate-180';
      case 'bl': return 'bottom-1 left-1 -rotate-90';
    }
  };
  return (
    <svg viewBox="0 0 20 20" className={`absolute w-3 h-3 stroke-[#d8b45a] fill-transparent stroke-[1.5] opacity-30 pointer-events-none ${getStyle()}`}>
      <path d="M0 4 L4 4 L4 0 M2 6 Q 6 6 6 2 M0 8 Q 8 8 8 0" />
    </svg>
  );
};

const FloatingRunes = ({ isHovered }: { isHovered: boolean }) => {
  const runes = ['敕', '令', '傩', '神', '祭', '煞'];
  // Memoize random values so they don't change on every re-render
  const randomValues = React.useMemo(() => {
    return [0, 1, 2, 3, 4].map(() => ({
      y: 50 - Math.random() * 50,
      xOffset: Math.random() * 20 - 10,
      rotate: Math.random() * 90 - 45,
      duration: 2 + Math.random(),
      delay: Math.random() * 1.5,
    }));
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const rv = randomValues[i];
        return (
        <motion.div
          key={i}
          className="absolute text-[#d8b45a] text-[12px] font-title opacity-0 drop-shadow-[0_0_2px_rgba(216,180,90,0.8)]"
          initial={{ x: 20 + i * 15, y: 200, scale: 0.5 }}
          animate={isHovered ? { 
            y: [200, rv.y], 
            opacity: [0, 0.6, 0],
            x: (20 + i * 15) + rv.xOffset,
            scale: [0.5, 1, 0.8],
            rotate: rv.rotate
          } : {}}
          transition={{ 
            duration: rv.duration, 
            repeat: Infinity, 
            delay: rv.delay,
            ease: "easeOut" 
          }}
        >
          {runes[i % runes.length]}
        </motion.div>
        );
      })}
    </div>
  );
};

const TalismanToken = ({ token, index, isHovered, onHover, onLeave, onClick }: any) => {
  return (
    <motion.div
      className={`absolute flex flex-col items-center ${isHovered ? 'z-50' : 'z-40'}`}
      style={{ left: token.x, top: token.y, x: '-50%', y: '-50%' }}
      initial={{ opacity: 0, scale: 0.5, rotate: token.rotation - 30 }}
      animate={{ opacity: 1, scale: isHovered ? 1.1 : 1, rotate: isHovered ? 0 : token.rotation, y: isHovered ? -15 : 0 }}
      transition={{ delay: isHovered ? 0 : 1.5 + index * 0.15, duration: isHovered ? 0.4 : 1.2, ease: [0.34, 1.56, 0.64, 1] }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      {/* 添加轻微投影，软化锐利边缘 */}
      <div className="relative group cursor-pointer w-24 md:w-32 h-64 md:h-80 rounded-md" style={{ filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.5))' }}>
        {/* 外层：虚化光边 */}
        <div className={`absolute inset-[-4px] bg-[#d4af37]/40 blur-[8px] transition-all duration-500 rounded-md ${isHovered ? 'opacity-100 animate-pulse scale-105' : 'opacity-20'}`} style={{ clipPath: tokenClipPath }} />
        
        {/* 外层：做旧古铜色边框 (带轻微磨损纹理) */}
        <div className="absolute inset-0 bg-[#7a4c22] rounded-md shadow-[inset_0_0_15px_rgba(0,0,0,0.9)]" style={{ clipPath: tokenClipPath }}>
          {/* 古铜磨损纹理 */}
          <div className="absolute inset-0 opacity-[0.3] mix-blend-multiply pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
          
          {/* 内层：极细朱砂红线 (外层古铜留出 3px，里面是红线 1px) */}
          <div className="absolute inset-[3px] bg-[#8b2a1a] rounded-sm" style={{ clipPath: tokenClipPathInner }}>
            
            {/* 核心内容区 (主题底色) 距离红线 1px */}
            <div className="absolute inset-[1px] overflow-hidden rounded-sm" style={{ clipPath: tokenClipPathContent, backgroundColor: token.themeColor || '#080504' }}>
              
              {/* 1. 宣纸肌理/木纹 (<10% 透明度)，缓慢流动模拟激活 */}
              <motion.div 
                className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay" 
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")', backgroundSize: '100px 100px' }}
                animate={isHovered ? { backgroundPosition: ['0px 0px', '20px 50px'] } : { backgroundPosition: '0px 0px' }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* 3. 边缘水渍晕染 */}
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-700" 
                style={{
                  backgroundImage: `radial-gradient(120% 50% at 50% -5%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(100% 50% at 50% 105%, rgba(0,0,0,0.6) 0%, transparent 60%)`,
                  mixBlendMode: 'overlay',
                  opacity: isHovered ? 0.9 : 0.5
                }} 
              />

              {/* 四个角花装饰 */}
              <TokenCornerDecor position="tl" />
              <TokenCornerDecor position="tr" />
              <TokenCornerDecor position="bl" />
              <TokenCornerDecor position="br" />

              {/* 主题化动效：悬停符文飘散 */}
              <FloatingRunes isHovered={isHovered} />

              {/* 悬停微光 */}
              <div className={`absolute inset-0 bg-gradient-to-b from-[#d4af37]/20 to-transparent pointer-events-none transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

                {/* 令牌文字内容 (未悬停时竖排，悬停时展开) */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center p-4 transition-opacity duration-300 ${isHovered ? 'opacity-0 hidden' : 'opacity-100'}`}>
                  <div className="w-8 h-8 md:w-10 md:h-10 mb-6 text-[#d8b45a] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"><TokenIcon id={token.id} /></div>
                  <span className="text-[#d8b45a] font-serif font-bold text-xl md:text-2xl mb-4 tracking-[0.2em] whitespace-nowrap opacity-90" style={{ writingMode: 'vertical-rl', textShadow: '2px 2px 4px rgba(0,0,0,0.9), -1px -1px 2px rgba(255,255,255,0.1)' }}>{token.title}</span>
                  <div className="w-[2px] h-6 bg-gradient-to-b from-transparent via-[#d8b45a]/60 to-transparent mb-4" />
                  <span className="text-[#e9dfc7] font-serif text-sm md:text-base tracking-[0.3em] font-bold opacity-80 whitespace-nowrap" style={{ writingMode: 'vertical-rl', textShadow: '2px 2px 4px rgba(0,0,0,0.9), -1px -1px 2px rgba(255,255,255,0.1)' }}>{token.subtitle}</span>
                </div>

                {/* 悬停状态内容 */}
                <div className={`absolute inset-0 flex flex-col items-center p-4 md:p-6 pt-8 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0 hidden'}`}>
                  
                  {/* 正文背景小水印 (篆体字/傩面) */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]">
                    <span className="font-title text-[100px] text-[#d8b45a] select-none" style={{ textShadow: 'none' }}>{token.id === 'intro' ? '傩' : token.id === 'drama' ? '戏' : token.id === 'roles' ? '神' : token.id === 'origins' ? '源' : '传'}</span>
                  </div>

                  <div className="w-10 h-10 text-[#d8b45a] mb-4 drop-shadow-[0_0_8px_rgba(216,180,90,0.8)]"><TokenIcon id={token.id} /></div>
                  <h3 className="text-[#d8b45a] font-serif font-bold text-xl md:text-2xl tracking-[0.15em] mb-2 whitespace-nowrap opacity-90" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.9)' }}>{token.title}</h3>
                  <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#d8b45a]/60 to-transparent my-2" />
                  <p className="text-[#e9dfc7] font-serif text-xs font-bold tracking-[0.2em] mb-4 opacity-80 whitespace-nowrap" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.9)' }}>{token.subtitle}</p>
                  
                  {/* 正文描述：移除 whitespace-nowrap，允许文字在小卡片内自动折行显示完全 */}
                  <div className="text-[#e9dfc7] font-serif text-xs md:text-[13px] leading-[1.8] text-center opacity-80 flex flex-col mb-6 px-1 w-full" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.9)', wordBreak: 'break-word' }}>
                    {token.desc.split('\n').map((line: string, i: number) => <span key={i}>{line}</span>)}
                  </div>

                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {token.tags.map((tag: string, i: number) => (
                      <span key={i} className="px-2 py-1 bg-[#d8b45a]/15 border border-[#d8b45a]/30 text-[#d8b45a] text-[10px] rounded-sm tracking-widest whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto text-[#d8b45a] text-xs tracking-[0.2em] border-b border-[#d8b45a]/40 pb-1 flex items-center gap-1 hover:text-[#e6c27a] transition-colors">
                    进入傩境 <span className="text-[10px]">→</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
    </motion.div>
  );
};

// 法阵线条与文字
const MagicCircle = memo(() => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 1, duration: 2, ease: "easeOut" }}
      className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center"
    >
      <div className="relative w-[76%] h-[76%]">
        {/* 外层断续符文法阵 (流光动效) */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-[#d8b45a]/20"
          style={{ borderStyle: 'dashed' }}
        >
          {/* 流光点 */}
          <div className="absolute top-0 left-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d8b45a] to-transparent -translate-x-1/2 blur-[2px]" />
          <div className="absolute bottom-0 left-1/2 w-16 h-[2px] bg-gradient-to-r from-transparent via-[#d8b45a] to-transparent -translate-x-1/2 blur-[2px]" />
        </motion.div>

        {/* 最外层结界环线 */}
        <div className="absolute -inset-[12%] rounded-full border border-[#d8b45a]/40" style={{ borderStyle: 'dashed', borderWidth: '0.5px' }} />

        {/* 放射状金线连接模块 */}
        {[0, 72, 144, -144, -72].map((angle, i) => (
          <div 
            key={`ray-${i}`}
            className="absolute left-1/2 top-1/2 w-[2px] bg-gradient-to-t from-transparent via-[#d8b45a]/30 to-transparent origin-bottom"
            style={{ 
              height: '50%',
              transform: `translateX(-50%) rotate(${angle}deg) translateY(-100%)` 
            }}
          />
        ))}

        {/* 内层细实线与篆体小字 */}
        <div className="absolute inset-[4%] rounded-full border border-[#d8b45a]/15">
          {['傩', '祭', '灵', '舞', '神'].map((char, i) => (
            <div 
              key={i}
              className="absolute text-[#d8b45a]/40 font-title text-sm"
              style={{
                left: `${50 + 50 * Math.sin((i * 72 * Math.PI) / 180)}%`,
                top: `${50 - 50 * Math.cos((i * 72 * Math.PI) / 180)}%`,
                transform: `translate(-50%, -50%) rotate(${i * 72}deg)`
              }}
            >
              {char}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

// 边角云雷纹装饰 (简化与压暗)
const EdgeDecorations = memo(() => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.15 }}
    transition={{ delay: 2.5, duration: 2 }}
    className="fixed inset-0 pointer-events-none z-50 mix-blend-screen"
  >
    {/* Top Left */}
    <svg viewBox="0 0 100 100" className="absolute top-4 left-4 w-20 h-20 stroke-[#d8b45a] fill-transparent stroke-[1]">
      <path d="M0 20 L20 20 L20 0 M10 30 Q 30 30 30 10 M0 40 Q 40 40 40 0" />
    </svg>
    {/* Top Right */}
    <svg viewBox="0 0 100 100" className="absolute top-4 right-4 w-20 h-20 stroke-[#d8b45a] fill-transparent stroke-[1] rotate-90">
      <path d="M0 20 L20 20 L20 0 M10 30 Q 30 30 30 10 M0 40 Q 40 40 40 0" />
    </svg>
    {/* Bottom Right */}
    <svg viewBox="0 0 100 100" className="absolute bottom-4 right-4 w-20 h-20 stroke-[#d8b45a] fill-transparent stroke-[1] rotate-180">
      <path d="M0 20 L20 20 L20 0 M10 30 Q 30 30 30 10 M0 40 Q 40 40 40 0" />
    </svg>
    {/* Bottom Left */}
    <svg viewBox="0 0 100 100" className="absolute bottom-4 left-4 w-20 h-20 stroke-[#d8b45a] fill-transparent stroke-[1] -rotate-90">
      <path d="M0 20 L20 20 L20 0 M10 30 Q 30 30 30 10 M0 40 Q 40 40 40 0" />
    </svg>
  </motion.div>
));

// 我们使用和参考图中极其类似的古篆/甲骨文/小篆风格的字符
const RUNE_CHARS = [
  '𠀀', '𠀁', '𠀂', '𠀃', '𠀄', '𠀅', '𠀆', '𠀇', '𠀈', '𠀉', 
  '𠀊', '𠀋', '𠀌', '𠀍', '𠀎', '𠀏', '𠀐', '𠀑', '𠀒', '𠀓',
  '𠀔', '𠀕', '𠀖', '𠀗', '𠀘', '𠀙', '𠀚', '𠀛', '𠀜', '𠀝',
  '𠀞', '𠀟', '𠀠', '𠀡', '𠀢', '𠀣', '𠀤', '𠀥', '𠀦', '𠀧'
]; // 使用扩展区的古汉字/甲骨文风格字符替代普通现代汉字

// 模拟具有空间透视感的8根光柱，高度还原图中两边粗大、中间细密的透视排列
const RUNE_PILLARS = [
  // 左侧
  { left: '4%', angle: -18, scale: 2.2, duration: 40, delay: 0, opacity: 0.6 },
  { left: '15%', angle: -12, scale: 1.5, duration: 55, delay: -15, opacity: 0.5 },
  { left: '26%', angle: -6, scale: 0.9, duration: 70, delay: -30, opacity: 0.4 },
  { left: '38%', angle: -2, scale: 0.5, duration: 85, delay: -10, opacity: 0.3 },
  // 右侧
  { left: '62%', angle: 2, scale: 0.5, duration: 80, delay: -25, opacity: 0.3 },
  { left: '74%', angle: 6, scale: 0.9, duration: 65, delay: -5, opacity: 0.4 },
  { left: '85%', angle: 12, scale: 1.5, duration: 50, delay: -20, opacity: 0.5 },
  { left: '96%', angle: 18, scale: 2.2, duration: 45, delay: -35, opacity: 0.6 },
];

const STATIC_RUNE_DATA = RUNE_PILLARS.map(() => {
  return [1, 2].map(() => {
    return Array.from({ length: 20 }).map(() => ({
      char: RUNE_CHARS[Math.floor(Math.random() * RUNE_CHARS.length)],
      rotate: Math.random() * 10 - 5
    }));
  });
});

const ANIMATE_Y = ['-50%', '0%'];

// 背景竖向符文雨 (具有空间透视的光柱效果)
const VerticalRuneRain = memo(() => {

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen" style={{ perspective: '1200px' }}>
      {/* 极淡的烟雾噪点纹理，用于弱化整体清晰度 */}
      <div className="absolute inset-0 z-10 opacity-20 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.2%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] mix-blend-overlay" />
      
      {RUNE_PILLARS.map((pillar, colIndex) => {
        return (
          <div
            key={colIndex}
            className="absolute top-[-30%] bottom-[-30%] flex flex-col items-center justify-start"
            style={{ 
              left: pillar.left, 
              width: '80px',
              transform: `translateX(-50%) rotate(${pillar.angle}deg) scale(${pillar.scale})`,
              transformOrigin: 'center center',
              opacity: pillar.opacity, // 增加透明度，让光柱更亮
              // 关键性能优化：将 maskImage 移到静态的父容器上，避免在每一帧动画中重绘遮罩
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
            }}
          >
            {/* 光柱背景强烈辉光 (仅保留背景模糊辉光，移除核心实体射线) */}
            <div className="absolute inset-0 w-[40px] left-1/2 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#f5d586] to-transparent opacity-60 blur-[20px]" />
            <div className="absolute inset-0 w-[20px] left-1/2 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ffffff] to-transparent opacity-30 blur-[10px]" />

            {/* 流星雨般的点状流光动画 */}
            {[0, 1, 2].map((i) => (
              <motion.div 
                key={`left-meteor-${i}`}
                className="absolute left-[10px] w-[2px] h-[30px] rounded-full bg-gradient-to-b from-transparent via-[#d8b45a] to-[#d8b45a] shadow-[0_0_8px_#d8b45a]"
                initial={{ top: '-30%', opacity: 0 }}
                animate={{ 
                  top: ['-30%', '130%'],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ 
                  duration: pillar.duration * 0.05 + Math.random() * 2, 
                  repeat: Infinity, 
                  ease: 'linear', 
                  delay: pillar.delay + i * (pillar.duration * 0.08)
                }}
              />
            ))}
            {[0, 1, 2].map((i) => (
              <motion.div 
                key={`right-meteor-${i}`}
                className="absolute right-[10px] w-[2px] h-[40px] rounded-full bg-gradient-to-b from-transparent via-[#d8b45a] to-[#d8b45a] shadow-[0_0_8px_#d8b45a]"
                initial={{ top: '-30%', opacity: 0 }}
                animate={{ 
                  top: ['-30%', '130%'],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{ 
                  duration: pillar.duration * 0.04 + Math.random() * 2, 
                  repeat: Infinity, 
                  ease: 'linear', 
                  delay: pillar.delay + i * (pillar.duration * 0.07) + 1.5
                }}
              />
            ))}

            {/* 符文滚动容器：增加 will-change 开启 GPU 硬件加速，优化卡顿 */}
            <motion.div
              className="flex flex-col items-center justify-start w-full"
              style={{ 
                // 强烈的金色文字辉光，模拟发光体。优化：移除过多层的模糊，只保留两层以降低渲染负担
                textShadow: '0 0 10px #ffffff, 0 0 30px #d8b45a',
                willChange: 'transform' // 开启 GPU 硬件加速
              }}
              animate={{ y: ANIMATE_Y }} // 从上往下极其缓慢地流动
              transition={{ 
                duration: pillar.duration, 
                repeat: Infinity, 
                ease: "linear",
                delay: pillar.delay
              }}
            >
              {/* 重复两组以实现无缝向下滚动 */}
              {[1, 2].map((group, groupIndex) => (
                <div key={group} className="flex flex-col items-center w-full">
                  {STATIC_RUNE_DATA[colIndex][groupIndex].map((rune, i) => (
                    <div 
                      key={`${group}-${i}`} 
                      className="text-[#ffffff] mb-8 flex flex-col items-center" 
                      style={{ 
                        fontFamily: 'sans-serif', // 这些特殊字符在系统默认字体中渲染得最像古篆
                        fontSize: `36px`, 
                        lineHeight: '1',
                        opacity: 0.9,
                        // 移除模糊，让符文在发光中保持相对锐利，符合图中效果
                        transform: `scaleY(1.2) rotate(${rune.rotate}deg)` // 拉长字体，更像古篆
                      }}
                    >
                      {/* 图中符文经常是两个叠在一起的复合体 */}
                      <span>{rune.char}</span>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
});

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const emberCanvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

    // 初始化 Three.js 极慢粒子背景与烟雾
    useEffect(() => {
      if (!emberCanvasRef.current) return;
      
      const canvas = emberCanvasRef.current;
      // 优化：开启 powerPreference 以使用高性能 GPU，降低设备功耗导致掉帧
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
      // 优化：限制像素比，降低渲染压力
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
  
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050302, 0.015);
  
      const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 220);
      camera.position.set(0, 5, 85);
  
      const particleCount = 400; // 优化：从600降低到400，因为背景已经有大量特效
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      const emberMeta: any[] = [];
  
      const hotColor = new THREE.Color('#d8b45a');
      const emberColor = new THREE.Color('#8b2a1a');
      const smokeColor = new THREE.Color('#2a2520'); // 烟雾颜色提亮一点点
  
      for (let i = 0; i < particleCount; i++) {
        const offset = i * 3;
        positions[offset] = (Math.random() - 0.5) * 150;
        positions[offset + 1] = Math.random() * 160 - 80;
        positions[offset + 2] = (Math.random() - 0.5) * 100;
  
        const mix = Math.random();
        const isSmoke = Math.random() > 0.4; // 60% 都是烟雾粒子
        const color = isSmoke ? smokeColor : hotColor.clone().lerp(emberColor, mix);
        
        colors[offset] = color.r;
        colors[offset + 1] = color.g;
        colors[offset + 2] = color.b;
        
        // 烟雾粒子尺寸变大，火星变小
        sizes[i] = isSmoke ? (Math.random() * 8 + 4) : (Math.random() * 1 + 0.5);
  
        emberMeta.push({
          speed: isSmoke ? 0.005 + Math.random() * 0.008 : 0.01 + Math.random() * 0.02,
          drift: isSmoke ? 2.0 + Math.random() * 3.0 : 0.5 + Math.random() * 1.0,
          sway: 0.5 + Math.random() * 1.5,
          resetOffset: Math.random() * 40,
          isSmoke,
        });
      }
  
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  
      const material = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (100.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            // 烟雾粒子边缘更柔和
            float alpha = smoothstep(0.5, 0.0, dist) * 0.4;
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    let animationFrameId: number;
    const animate = (time: number) => {
      const positionAttribute = particleSystem.geometry.getAttribute('position') as THREE.BufferAttribute;
      const particlePositions = positionAttribute.array as Float32Array;
      
      for (let i = 0; i < emberMeta.length; i++) {
        const offset = i * 3;
        const meta = emberMeta[i];
        const sway = Math.sin(time * 0.0003 * meta.sway + i) * meta.drift;
        
        particlePositions[offset] += (sway * 0.001 - particlePositions[offset] * 0.00005);
        particlePositions[offset + 1] += meta.speed;
        particlePositions[offset + 2] += Math.cos(time * 0.0002 + i) * 0.002;

        if (particlePositions[offset + 1] > 80) {
          particlePositions[offset] = (Math.random() - 0.5) * 150;
          particlePositions[offset + 1] = -80 - meta.resetOffset;
          particlePositions[offset + 2] = (Math.random() - 0.5) * 100;
        }
      }

      positionAttribute.needsUpdate = true;
      particleSystem.rotation.y = time * 0.00001;

      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    animate(0);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  const handleReturnToRitual = () => {
    window.location.hash = '/';
    // 强制触发 hashchange 事件，因为 React Router 可能会拦截某些跳转
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  return (
    <div 
      ref={pageRef} 
      className="fixed inset-0 w-full bg-[#050302] text-[#e9dfc7] overflow-hidden font-serif selection:bg-[#8b2a1a]/40 selection:text-[#d8b45a]"
    >
      {/* 返回首页按钮 */}
      {!activeSection && (
        <div className="absolute top-6 right-8 z-[150]">
          <button
            onClick={handleReturnToRitual}
            className="text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-6 py-2 hover:bg-[#d8b45a]/10 backdrop-blur-sm drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] flex items-center gap-2 group"
          >
            <span className="w-1.5 h-1.5 bg-[#c23b22] block rotate-45 group-hover:bg-[#e6c27a] transition-colors" />
            返回首页
          </button>
        </div>
      )}


      {/* 自定义图片背景层 */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-100">
        <img 
          src={customBg} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-screen opacity-50" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#050302_95%)]" />
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-[#050302] to-transparent opacity-90" />
      </div>

      {/* 底层肌理 (古绢/青铜锈迹) 透明度 6% */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.06] mix-blend-overlay" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%225%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} 
      />

      {/* 全局暗角 (视觉聚焦中心) */}
      <div className="fixed inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,3,2,0.9)_100%)]" />

      {/* 边缘装饰与辅文 */}
      <EdgeDecorations />
      
      {/* 顶部文化辅文 */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
      >
        <div className="text-[#d8b45a]/60 font-title text-sm md:text-base tracking-[0.5em] mb-1">非遗傩戏</div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#8b2a1a]/60" />
          <span className="text-[#8b2a1a]/80 font-title text-xs tracking-[0.3em]">溯源百态</span>
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#8b2a1a]/60" />
        </div>
        <div className="text-[#d8b45a]/40 font-serif italic text-[10px] tracking-widest mt-1">戴上面孔是神，摘下脸子是人</div>
      </motion.div>

      {/* 左右两侧小型文化元素 (竖向) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="fixed left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-8 pointer-events-none"
      >
        <div className="w-4 h-16 border-l border-[#d8b45a]" />
        <div className="text-[#d8b45a] font-title text-xs" style={{ writingMode: 'vertical-rl', letterSpacing: '0.5em' }}>祭之以礼</div>
        <div className="w-4 h-16 border-l border-[#d8b45a]" />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-8 pointer-events-none items-end"
      >
        <div className="w-4 h-16 border-r border-[#d8b45a]" />
        <div className="text-[#d8b45a] font-title text-xs" style={{ writingMode: 'vertical-rl', letterSpacing: '0.5em' }}>驱之以舞</div>
        <div className="w-4 h-16 border-r border-[#d8b45a]" />
      </motion.div>

      {/* 背景光晕层 */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-100">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d8b45a] opacity-[0.03] blur-[100px] rounded-full mix-blend-screen" />
      </div>

      {/* 极慢粒子流动背景 */}
      <canvas ref={emberCanvasRef} className="fixed inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen opacity-40" />

      {/* 竖向古篆符文雨背景层 */}
      <VerticalRuneRain />

      {/* 核心交互区域 (居中正方形容器) -> 改为固定容器 */}
      <div className="relative w-full min-h-screen flex items-center justify-center pointer-events-none pb-56 z-30">

        <div className="relative w-[1000px] h-[1000px] max-w-[100vw] max-h-[100vh] pointer-events-auto -mt-44">

          {/* 法阵层 */}
          <MagicCircle />

          {/* 中心区域承托圆盘 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 2 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full z-10"
            style={{ background: 'radial-gradient(circle, rgba(139,42,26,0.2) 0%, transparent 70%)' }}
          />

          {/* 中心抽象傩面图腾 (金线) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ delay: 1, duration: 2, ease: "easeOut" }}
            className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] z-10 flex items-center justify-center pointer-events-none"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#d8b45a] fill-none stroke-[0.5] opacity-50">
              {/* 双眼 */}
              <path d="M30 40 Q40 35 45 40 M70 40 Q60 35 55 40" />
              <circle cx="37.5" cy="40" r="2" fill="#d8b45a" />
              <circle cx="62.5" cy="40" r="2" fill="#d8b45a" />
              {/* 火焰眉 */}
              <path d="M25 35 Q35 20 45 30 M75 35 Q65 20 55 30" />
              {/* 獠牙与嘴 */}
              <path d="M40 65 Q50 75 60 65" />
              <path d="M45 65 L42 75 L48 68 M55 65 L58 75 L52 68" />
              {/* 轮廓 */}
              <path d="M20 50 Q50 100 80 50 Q80 10 50 10 Q20 10 20 50 Z" strokeDasharray="2 4" />
            </svg>
          </motion.div>

          {/* 绝对核心：巨大“五方傩境”书法标题 */}
          <motion.div
            initial={{ opacity: 0, scale: 1.1, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
          >
            <img 
              src={titleImg} 
              alt="五方傩境" 
              className="w-full max-w-[700px] h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] filter sepia-[0.3] brightness-125 contrast-125 translate-y-[-60px]"
            />
            <div className="text-[#d8b45a] font-serif text-sm md:text-base tracking-[0.5em] mt-2 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] translate-y-[-60px]">
              以面具为媒，沟通天地人神
            </div>
            {/* 标题周围星轨弧线 */}
            <motion.svg 
              animate={{ rotate: 360 }} 
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              viewBox="0 0 600 600" 
              className="absolute w-[600px] h-[600px] stroke-[#d8b45a] fill-none stroke-[0.5] opacity-30 translate-y-[-40px]"
            >
              <path d="M 50 300 A 250 250 0 0 1 550 300" strokeDasharray="1 10" />
              <path d="M 100 300 A 200 200 0 0 0 500 300" strokeDasharray="2 20" />
            </motion.svg>
          </motion.div>

          {/* 五方模块令牌 */}
          {tokensData.map((token, i) => (
            <TalismanToken
              key={i}
              index={i}
              token={token}
              isHovered={hoveredIndex === i}
              onHover={() => setHoveredIndex(i)}
              onLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveSection(token.id)}
            />
          ))}

        </div>
      </div>

      {/* 底部窄幅卷轴简介 (跟随页面滚动) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.0, duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[60] pointer-events-none"
      >
        <div className="flex items-center gap-6 px-12 py-2.5 bg-[#050302]/80 backdrop-blur-md border border-[#d8b45a]/20 shadow-[0_0_20px_rgba(0,0,0,0.9)] relative overflow-hidden">
          {/* 卷轴装饰纹理 */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 10%22%3E%3Cpath d=%22M0 5Q2.5 0 5 5T10 5%22 fill=%22none%22 stroke=%22%23d8b45a%22 stroke-width=%220.5%22 opacity=%220.2%22/%3E%3C/svg%3E')] bg-repeat-y" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 10 10%22%3E%3Cpath d=%22M0 5Q2.5 0 5 5T10 5%22 fill=%22none%22 stroke=%22%23d8b45a%22 stroke-width=%220.5%22 opacity=%220.2%22/%3E%3C/svg%3E')] bg-repeat-y rotate-180" />
          
          <span className="w-1.5 h-1.5 rotate-45 bg-[#8b2a1a] z-10" />
          <p className="font-serif text-[#d8b45a]/90 text-sm md:text-base tracking-[0.5em] whitespace-nowrap z-10">
            溯源五方傩韵<span className="mx-6 text-[#d8b45a]/40">·</span>传承千年民俗
          </p>
          <span className="w-1.5 h-1.5 rotate-45 bg-[#8b2a1a] z-10" />
        </div>
        <div className="text-[#d8b45a]/40 text-[9px] tracking-widest">国家级非物质文化遗产 · 傩文化数字博物馆</div>
      </motion.div>

      {/* 具体板块弹出层 */}
      <AnimatePresence>
        {activeSection === 'intro' && <SectionIntro onClose={() => setActiveSection(null)} />}
        {activeSection === 'origins' && <SectionOrigins onClose={() => setActiveSection(null)} />}
        {activeSection === 'roles' && <SectionRoles onClose={() => setActiveSection(null)} />}
        {activeSection === 'drama' && <SectionDrama onClose={() => setActiveSection(null)} />}
        {activeSection === 'inheritors' && <SectionInheritors onClose={() => setActiveSection(null)} />}
      </AnimatePresence>

    </div>
  );
}
