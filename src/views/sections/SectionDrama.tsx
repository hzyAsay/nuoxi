import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import mengjiangnvVideo from '../../assets/mengjiangnv.mp4';
import kaishanVideo from '../../assets/kaishan.mp4';
import dayimaVideo from '../../assets/dayima.mp4';
import guangongVideo from '../../assets/guangong.mp4';
import dramaBg from '../../assets/drama-bg.png';

const dramaData = [
  {
    id: 'kaishan',
    title: '《开山》',
    type: '法事性剧目',
    plot: '开山神将受命下凡，挥舞兵器斩杀盘踞在人间的邪魔精怪，为主家扫清平安障碍。表演粗犷有力，充满原始的野性美。',
    culture: '象征扫除一切不洁与障碍，是典型的“驱傩”原意体现，祈求风调雨顺、国泰民安。',
    points: '重点看其刚猛的舞蹈动作、与节奏激烈的锣鼓严丝合缝，以及面具赋予角色的非人神威。',
    quote: '开山斩邪魅，威武镇四方！',
    translation: '开山神将斩除一切邪祟，以威武之姿镇守四方平安！',
    video: kaishanVideo
  },
  {
    id: 'guangong',
    title: '《关公祭刀》',
    type: '英雄神将戏',
    plot: '演绎关公出征前祭拜青龙偃月刀的庄严仪式。关公伴随着急促的锣鼓声，展示其标志性的威武亮相与刀法。',
    culture: '将历史英雄人物神格化，借关公的忠义与勇武之气来震慑四方邪祟，是军傩与祭祀文化深度融合的体现。',
    points: '重点观赏关公独特的起霸程式（亮相动作），以及因角色身份极其神圣而带来的庄重肃穆的表演氛围。',
    quote: '青龙刀冷凝霜雪，赤兔马踏破九霄。',
    translation: '青龙偃月刀的刀光如冰霜般寒冷，赤兔马奔驰的威势仿佛能踏破九天。',
    video: guangongVideo
  },
  {
    id: 'dayima',
    title: '《大姨妈说媒》',
    type: '民俗喜剧',
    plot: '讲述了巧嘴大姨妈走村串户为人说媒牵线的市井故事。表演诙谐幽默，充满了浓郁的乡土气息与生活情趣。',
    culture: '通过幽默夸张的表演，生动刻画了古代乡村社会中媒婆的典型形象，反映了民间对美好婚姻的向往与乐观豁达的生活态度。',
    points: '重点欣赏面具的夸张造型、标志性的滑稽步伐，以及充满地方方言特色的逗趣对白。',
    quote: '东家走来西家串，全凭我这张巧嘴，能把石头说开花，能让铁树发新芽！',
    translation: '东家走走，西家串串，全凭我这灵巧的嘴，能把死石头说得开出花来，能让枯铁树长出新芽！',
    video: dayimaVideo
  },
  {
    id: 'mengjiangnv',
    title: '《孟姜女》',
    type: '世俗爱情剧',
    plot: '完整演绎孟姜女送寒衣、哭长城的故事。表演细腻，唱腔哀婉。',
    culture: '在祭祀中上演，将夫妻情义与宗族伦理教化结合，为严肃仪式增添人情温度。',
    points: '注意孟姜女没有戴面具（或戴清秀半脸面具），以真容演唱，与戴面具的神将形成强烈对比。',
    quote: '正月里来是新春，家家户户点红灯。别人家点灯照夫主，孟姜女点灯照孤身。',
    translation: '正月新年，家家户户点亮红灯。别人点灯是为了照亮丈夫归家，而我点灯只照着自己孤单的身影。',
    video: mengjiangnvVideo
  }
];

export default function SectionDrama({ onClose }: { onClose: () => void }) {
  const [activeId, setActiveId] = useState(dramaData[0].id);
  const activeData = dramaData.find(d => d.id === activeId)!;

  useEffect(() => {
    return () => {
      if (window.globalBgm && window.__wasBgmPausedByMedia) {
        window.globalBgm.play();
        window.__wasBgmPausedByMedia = false;
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[#0a0a0f] text-[#e9dfc7] overflow-y-auto font-serif flex flex-col"
    >
      {/* 背景图层 */}
      <div 
        className="fixed inset-0 pointer-events-none" 
        style={{ 
          backgroundImage: `url(${dramaBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8
        }} 
      />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(45,27,21,0.6)_0%,rgba(10,10,15,0.7)_100%)]" />
      <div className="fixed inset-0 pointer-events-none opacity-20 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}></div>

      <div className="flex-none p-6 flex justify-between items-center z-50 relative bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent">
        <h2 className="font-title text-[#d8b45a] text-2xl tracking-[0.3em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]" style={{ zIndex: 60 }}>古戏流芳 · 傩戏戏剧</h2>
        <button
          onClick={onClose}
          className="text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-6 py-2 hover:bg-[#d8b45a]/10 backdrop-blur-sm"
        >
          返回五方
        </button>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full p-8 flex flex-col md:flex-row gap-12 pt-8 relative z-10">
        
        {/* 左侧：剧目列表 */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          <h3 className="text-[#a89987] tracking-[0.2em] mb-6 text-sm flex items-center gap-2">
            <span className="w-1 h-4 bg-[#d8b45a] block" />
            经典剧目档案
          </h3>
          {dramaData.map(drama => (
            <button
              key={drama.id}
              onClick={() => setActiveId(drama.id)}
              className={`relative p-6 text-left transition-all duration-500 overflow-hidden group ${
                activeId === drama.id 
                  ? 'bg-gradient-to-r from-[#151210]/90 to-[#151210]/40 border-l-2 border-l-[#c23b22] border-y border-r border-[#d8b45a]/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] translate-x-2' 
                  : 'bg-black/30 border border-[#d8b45a]/10 hover:border-[#d8b45a]/40 hover:bg-black/50 hover:translate-x-1'
              }`}
            >
              {/* 选中状态的背景光晕 */}
              {activeId === drama.id && (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(194,59,34,0.15),transparent)] pointer-events-none" />
              )}
              {/* 右下角的装饰性角花 */}
              <div className={`absolute bottom-0 right-0 w-8 h-8 border-b border-r transition-colors duration-500 ${activeId === drama.id ? 'border-[#d8b45a]/40' : 'border-transparent group-hover:border-[#d8b45a]/20'}`} />

              <span className={`block text-xs font-bold tracking-[0.2em] mb-2 relative z-10 ${activeId === drama.id ? 'text-[#c23b22]' : 'text-[#a89987] group-hover:text-[#c23b22]/70'}`}>
                {drama.type}
              </span>
              <span className={`font-title text-xl tracking-[0.1em] relative z-10 ${activeId === drama.id ? 'text-[#e6c27a]' : 'text-[#d8b45a]'}`}>
                {drama.title}
              </span>
            </button>
          ))}
          
          {/* 观看要点移至左侧列表下方 */}
          <div className="mt-8 relative p-6 border border-[#d8b45a]/20 bg-[linear-gradient(135deg,rgba(21,18,16,0.9),rgba(10,10,15,0.9))] shadow-lg">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#c23b22] to-transparent opacity-80" />
            <h4 className="flex items-center gap-2 text-[#e6c27a] text-sm font-bold tracking-[0.2em] mb-4">
              <span className="w-1.5 h-1.5 bg-[#d8b45a] rotate-45 block" />
              观看要点
            </h4>
            <p className="text-[#a89987] text-sm leading-relaxed text-justify">{activeData.points}</p>
          </div>
        </div>

        {/* 右侧：剧目详情与视频模拟 */}
        <div className="w-full md:w-2/3 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col h-full"
            >
              {/* 视频播放器 */}
              <div className="w-full aspect-video bg-[#0a0a0f]/80 backdrop-blur-md border border-[#d8b45a]/30 shadow-[0_10px_40px_rgba(0,0,0,0.9)] mb-8 relative flex items-center justify-center group p-2">
                {/* 内部容器，用于放置视频，产生“画框”效果 */}
                <div className="relative w-full h-full overflow-hidden border border-[#d8b45a]/10 bg-black">
                  {/* 视频边框角花移到内层容器 */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#d8b45a]/60 z-10 pointer-events-none" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#d8b45a]/60 z-10 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#d8b45a]/60 z-10 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#d8b45a]/60 z-10 pointer-events-none" />
                  
                  {activeData.video ? (
                    <video 
                      src={activeData.video} 
                      controls 
                      className="w-full h-full object-contain bg-black/40"
                      onPlay={() => {
                        if (window.globalBgm && window.globalBgm.isPlaying) {
                          window.globalBgm.pause();
                          window.__wasBgmPausedByMedia = true;
                        }
                      }}
                      onPause={() => {
                        if (window.globalBgm && window.__wasBgmPausedByMedia) {
                          window.globalBgm.play();
                          window.__wasBgmPausedByMedia = false;
                        }
                      }}
                      onEnded={() => {
                        if (window.globalBgm && window.__wasBgmPausedByMedia) {
                          window.globalBgm.play();
                          window.__wasBgmPausedByMedia = false;
                        }
                      }}
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] opacity-20 mix-blend-overlay" />
                      <div className="w-16 h-16 rounded-full border border-[#e6c27a] flex items-center justify-center bg-[#0a0a0f]/80 cursor-pointer group-hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-[#e6c27a] border-b-[10px] border-b-transparent ml-1" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 h-1 bg-[#1a1308]">
                        <div className="h-full w-1/3 bg-[#c23b22]" />
                      </div>
                    </>
                  )}
                  <span className="absolute top-4 right-4 text-[10px] text-[#e6c27a] tracking-[0.2em] px-3 py-1.5 bg-[#0a0a0f]/90 border border-[#d8b45a]/30 pointer-events-none flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#c23b22] rounded-full animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
                    现场演出影像
                  </span>
                </div>
              </div>

              {/* 剧本摘录 */}
              <div className="mb-7 relative px-12 py-8 bg-gradient-to-r from-transparent via-[#151210]/90 to-transparent text-center">
                {/* 装饰性花纹 */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#c23b22]/50 to-transparent" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#c23b22]/50 to-transparent" />
                
                <p className="font-title text-2xl md:text-3xl text-[#e6c27a] mb-4 tracking-[0.15em] leading-loose drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] relative inline-block">
                  <span className="absolute -left-8 -top-4 text-5xl text-[#d8b45a]/20 select-none font-serif">“</span>
                  {activeData.quote}
                  <span className="absolute -right-8 -bottom-6 text-5xl text-[#d8b45a]/20 select-none font-serif">”</span>
                </p>
                <p className="text-sm text-[#a89987] tracking-[0.12em] leading-relaxed max-w-3xl mx-auto mt-2">
                  {activeData.translation}
                </p>
              </div>

              {/* 详情解读 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 flex-1 relative">
                {/* 中间的分割线 */}
                <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-[#d8b45a]/20 to-transparent -translate-x-1/2" />
                
                <div className="bg-[#0a0a0f]/40 p-6 border border-[#d8b45a]/10 hover:bg-[#0a0a0f]/60 transition-colors">
                  <h4 className="flex items-center gap-2 text-[#e6c27a] text-sm font-bold tracking-[0.2em] mb-4">
                    <span className="w-1 h-4 bg-[#c23b22]" />
                    剧情梗概
                  </h4>
                  <p className="text-[#a89987] text-sm leading-relaxed text-justify opacity-90">{activeData.plot}</p>
                </div>
                <div className="bg-[#0a0a0f]/40 p-6 border border-[#d8b45a]/10 hover:bg-[#0a0a0f]/60 transition-colors">
                  <h4 className="flex items-center gap-2 text-[#e6c27a] text-sm font-bold tracking-[0.2em] mb-4">
                    <span className="w-1 h-4 bg-[#c23b22]" />
                    文化内涵
                  </h4>
                  <p className="text-[#a89987] text-sm leading-relaxed text-justify opacity-90">{activeData.culture}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
