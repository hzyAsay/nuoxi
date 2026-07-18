import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import longkaichunImg from '../../assets/longkaichun.jpg';
import yaojiaweiImg from '../../assets/yaojiawei.jpg';
import suliwenImg from '../../assets/suliwen.jpg';
import inheritorsBg from '../../assets/inheritors-bg.png';

// 新导入的传承人照片
import liushaoningImg from '../../assets/liushaoning.jpg';
import liumingshengImg from '../../assets/liumingsheng.jpg';
import shidongpingImg from '../../assets/shidongping.webp';
import yangyunxiaImg from '../../assets/yangyunxia.jpg';
import luochunmingImg from '../../assets/luochunming.jpg';
import tanjianxinImg from '../../assets/tanjianxin.jpg';

const publicAsset = (file: string) => `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`;

const inheritorsData = [
  {
    id: 'suliwen',
    name: '苏立文',
    title: '梅山傩戏国家级代表性传承人',
    quote: '这12代以来我家傩戏都是父子相传，守护好祖宗传下来的技艺，这是我的命。',
    age: '83岁',
    school: '湖南梅山傩戏',
    learning: '6岁经《抛牌过度》仪式定为传人，12岁起师从父亲系统学习傩艺、师教道教、武术等。',
    skill: '全面掌握《搬开山》《搬锯匠》等梅山傩戏大部分剧目，精通动作、唱调与锣鼓击打。',
    lineage: '苏氏傩坛第12代掌教师公',
    story: '他没进过学堂，但唱起傩戏时眼睛便焕发夺目神采。文革时期白天务农，晚上苦练傩技。70年代末恢复后，他接过父师衣钵，香火行遍冷水江、新化等地。曾带队赴北京参与中日文化交流演出《开坛》《搬锯匠》大获成功，如今大儿子已被确认为第13代传人。',
    img: suliwenImg,
    audioFile: 'suliwen-story.m4a',
    status: {
      disciples: 20,
      shows: 40,
      facility: '苏氏傩坛'
    }
  },
  {
    id: 'longkaichun',
    name: '龙开春',
    title: '侗族傩戏国家级传承人',
    quote: '只有傩神到场了，“咚咚推”才能开演。',
    age: '享年90岁',
    school: '湖南新晃侗族傩戏',
    learning: '17岁随祖太公学习“咚咚推”，1948年加入傩戏班，受叔祖父与叔父悉心教导。',
    skill: '可饰演各类剧中人物，将《跳土地》等28个剧目人物表演得惟妙惟肖。',
    lineage: '国家级非物质文化遗产项目傩戏代表性传承人',
    story: '每次演出“咚咚推”前，他都要烧纸上香，闭眼弓身念咒请傩神。数十年间他演出不辍，与叔父一起培养了近30名演员。面对传承危机，他们打破了“咚咚推”只传本寨“龙、姚、杨”三姓男子的古老规矩，开始向外姓和媳妇传授，但依然坚守着“传媳不传女”的传统底线，为这项古老艺术留下了珍贵的火种。',
    img: longkaichunImg,
    audioFile: 'longkaichun-story.m4a',
    status: {
      disciples: 30,
      shows: 28,
      facility: '传承剧目数'
    }
  },
  {
    id: 'yaojiawei',
    name: '姚家伟',
    title: '池州傩戏国家级代表性传承人',
    quote: '传承的不止是技艺，更是一种精神。守护祠堂，就是守住了家族的‘根’，也守住了乡情。',
    age: '60岁',
    school: '安徽池州傩戏',
    learning: '出生于傩戏世家，儿时在父亲偷偷哼唱中耳濡目染，20岁正式加入荡里姚傩戏会。',
    skill: '嗓音纯正高亢，饱含古韵；动作粗犷刚健，原始古朴。不仅能演，还能整理发掘傩戏剧本。',
    lineage: '第二批国家级非物质文化遗产项目传承人',
    story: '文革时期傩戏匿迹，但他父亲等老辈在私下偷偷哼唱，这成了他童年的底色。80年代恢复后，他迅速成为佼佼者。他不仅到处搜集珍贵的傩戏剧本，更自觉担起保护明代姚氏宗祠的重任。如今他通过非遗“名师带徒”工程，让古老傩戏在年轻一代中焕发生机。',
    img: yaojiaweiImg,
    audioFile: 'yaojiawei-story.m4a', // 新增专属音频路径
    status: {
      disciples: 10,
      shows: 20,
      facility: '池州市傩戏传习馆教学'
    }
  }
];

export default function SectionInheritors({ onClose }: { onClose: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeData = inheritorsData[currentIndex];

  useEffect(() => {
    // 组件卸载时停止音频
    return () => {
      stopSpeech();
      if (window.globalBgm && window.__wasBgmPausedByMedia) {
        window.globalBgm.play();
        window.__wasBgmPausedByMedia = false;
      }
    };
  }, []);

  const handleNext = () => {
    stopSpeech();
    setCurrentIndex((prev) => (prev + 1) % inheritorsData.length);
  };
  
  const handlePrev = () => {
    stopSpeech();
    setCurrentIndex((prev) => (prev - 1 + inheritorsData.length) % inheritorsData.length);
  };

  const handleClose = () => {
    stopSpeech();
    onClose();
  };

  const stopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    if (window.globalBgm && window.__wasBgmPausedByMedia) {
      window.globalBgm.play();
      window.__wasBgmPausedByMedia = false;
    }
  };

  // 确保页面加载时能获取到语音列表
  useState(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  });

  const toggleSpeech = () => {
    if (isPlaying) {
      stopSpeech();
    } else {
      if (window.globalBgm && window.globalBgm.isPlaying) {
        window.globalBgm.pause();
        window.__wasBgmPausedByMedia = true;
      }
      
      // 检查当前人物是否有专属音频文件
      if (activeData.audioFile) {
        if (!audioRef.current) {
          audioRef.current = new Audio(publicAsset(activeData.audioFile));
          audioRef.current.onended = () => {
            setIsPlaying(false);
            if (window.globalBgm && window.__wasBgmPausedByMedia) {
              window.globalBgm.play();
              window.__wasBgmPausedByMedia = false;
            }
          };
        } else {
          audioRef.current.src = publicAsset(activeData.audioFile);
          // onended might need to be reassigned in case it was lost, but it's attached to the instance.
          // let's ensure it handles bgm
          audioRef.current.onended = () => {
            setIsPlaying(false);
            if (window.globalBgm && window.__wasBgmPausedByMedia) {
              window.globalBgm.play();
              window.__wasBgmPausedByMedia = false;
            }
          };
        }
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        setIsPlaying(true);
        return;
      }

      // 如果没有专属音频，使用 TTS
      if (!window.speechSynthesis) {
        alert("您的浏览器不支持语音朗读功能");
        return;
      }

      // 提取中文语音包，优先选择更高质量的声音（如 Xiaoxiao 或 Huihui 等自然声音）
      const voices = window.speechSynthesis.getVoices();
      const zhVoices = voices.filter(voice => voice.lang.includes('zh'));
      // 尝试匹配微软 Edge 浏览器或者某些系统自带的更自然的中文女声或男声
      const preferredVoice = zhVoices.find(v => v.name.includes('Xiaoxiao') || v.name.includes('Yaoyao') || v.name.includes('Kangkang') || v.name.includes('Yunxi')) || zhVoices[0];

      // 将文本中的标点符号替换为逗号或者添加停顿，让断句更明显，减少机器感
      const formattedText = activeData.story
        .replace(/。/g, '。 ')
        .replace(/，/g, '， ')
        .replace(/！/g, '！ ')
        .replace(/？/g, '？ ');

      const u = new SpeechSynthesisUtterance(formattedText);
      u.lang = 'zh-CN';
      
      if (preferredVoice) {
        u.voice = preferredVoice;
      }
      
      // 调整语速和音调，让声音更有讲故事的娓娓道来感
      u.rate = 0.85; // 稍微更慢一点
      u.pitch = 0.9; // 音调稍微降低一点点
      
      u.onend = () => {
        setIsPlaying(false);
        if (window.globalBgm && window.__wasBgmPausedByMedia) {
          window.globalBgm.play();
          window.__wasBgmPausedByMedia = false;
        }
      };
      
      setUtterance(u);
      window.speechSynthesis.speak(u);
      setIsPlaying(true);
    }
  };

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
          backgroundImage: `url(${inheritorsBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.25
        }} 
      />

      <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-[#0a0a0f] to-transparent">
        <h2 className="font-title text-[#d8b45a] text-xl tracking-[0.3em]">匠心不灭 · 传承影像</h2>
        <button
          onClick={handleClose}
          className="text-[#d8b45a] hover:text-[#e6c27a] transition-colors font-title tracking-[0.2em] border border-[#d8b45a]/30 px-4 py-2 hover:bg-[#d8b45a]/10"
        >
          返回五方
        </button>
      </div>

      {/* 传承人轮播区域 */}
      <div className="min-h-screen pt-24 pb-8 flex flex-col items-center justify-center relative">
        <div className="w-full max-w-6xl mx-auto px-8 flex flex-col md:flex-row gap-12 items-stretch mt-8">
          
          {/* 左侧：肖像与心声 */}
          <div className="w-full md:w-5/12 flex flex-col justify-center relative -left-4 md:-left-8 mt-4 md:mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* 模拟环境肖像 */}
                <div className="w-full aspect-[3/4] bg-[#151210] border border-[#d8b45a]/30 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')] opacity-30 mix-blend-overlay pointer-events-none z-10" />
                  
                  {activeData.img ? (
                    <img 
                      src={activeData.img} 
                      alt={activeData.name} 
                      className="absolute inset-0 w-full h-full object-cover" 
                      style={
                        activeData.id === 'longkaichun' ? { objectPosition: '85% center' } : 
                        activeData.id === 'yaojiawei' ? { objectPosition: '70% center' } : 
                        activeData.id === 'suliwen' ? { objectPosition: '30% center' } : 
                        undefined
                      }
                    />
                  ) : (
                    <span className="text-6xl opacity-20">👤</span>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
                </div>
                
                {/* 姓名与称号 */}
                <div className="absolute bottom-8 left-8 right-8 z-10">
                  <h3 className="text-4xl font-title text-[#e6c27a] tracking-[0.15em] mb-2">{activeData.name}</h3>
                  <p className="text-[#c23b22] font-bold text-sm tracking-[0.2em]">{activeData.title}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 控制按钮 */}
            <div className="flex gap-4 mt-8 justify-start">
              <button 
                onClick={handlePrev} 
                className="group flex items-center justify-center gap-2 h-12 px-6 border border-[#d8b45a]/30 bg-[#151210]/50 hover:bg-[#d8b45a]/10 hover:border-[#e6c27a] transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#d8b45a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[#d8b45a] font-bold text-lg group-hover:-translate-x-1 transition-transform">←</span>
                <span className="text-[#a89987] group-hover:text-[#e6c27a] text-sm tracking-[0.2em] transition-colors">上一位</span>
              </button>
              
              <button 
                onClick={handleNext} 
                className="group flex items-center justify-center gap-2 h-12 px-6 border border-[#d8b45a]/30 bg-[#151210]/50 hover:bg-[#d8b45a]/10 hover:border-[#e6c27a] transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-l from-[#d8b45a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[#a89987] group-hover:text-[#e6c27a] text-sm tracking-[0.2em] transition-colors">下一位</span>
                <span className="text-[#d8b45a] font-bold text-lg group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          {/* 右侧：传承档案 */}
          <div className="w-full md:w-7/12 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* 一句话心声 */}
                <div className="border-l-2 border-[#c23b22] pl-6 py-2 mb-12 relative">
                  <span className="absolute -left-3 -top-2 text-4xl text-[#c23b22] opacity-30 font-serif">"</span>
                  <p className="font-title text-2xl md:text-3xl text-[#d8b45a] tracking-[0.1em] leading-relaxed">
                    {activeData.quote}
                  </p>
                </div>

                {/* 档案细节 */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  <div className="col-span-1 border-b border-[#d8b45a]/10 pb-2">
                    <span className="text-[#a89987] tracking-[0.2em] block mb-1">年龄</span>
                    <span className="text-[#e9dfc7]">{activeData.age}</span>
                  </div>
                  <div className="col-span-1 border-b border-[#d8b45a]/10 pb-2">
                    <span className="text-[#a89987] tracking-[0.2em] block mb-1">所属流派</span>
                    <span className="text-[#e9dfc7]">{activeData.school}</span>
                  </div>
                  <div className="col-span-2 border-b border-[#d8b45a]/10 pb-2">
                    <span className="text-[#a89987] tracking-[0.2em] block mb-1">传承谱系</span>
                    <span className="text-[#e6c27a] font-title tracking-[0.1em]">{activeData.lineage}</span>
                  </div>
                  <div className="col-span-2 border-b border-[#d8b45a]/10 pb-2">
                    <span className="text-[#a89987] tracking-[0.2em] block mb-1">习艺经历</span>
                    <span className="text-[#e9dfc7] leading-relaxed">{activeData.learning}</span>
                  </div>
                  <div className="col-span-2 border-b border-[#d8b45a]/10 pb-2">
                    <span className="text-[#c23b22] font-bold tracking-[0.2em] block mb-1">绝活</span>
                    <span className="text-[#e9dfc7] leading-relaxed">{activeData.skill}</span>
                  </div>
                </div>

                {/* 他的故事 */}
                <div className="bg-[#151210] p-6 border border-[#d8b45a]/10 mt-6 relative">
                  <button 
                    onClick={toggleSpeech}
                    className={`absolute -top-4 -right-4 w-12 h-12 rounded-full ${isPlaying ? 'bg-[#d8b45a]' : 'bg-[#c23b22]'} text-[#0a0a0f] flex items-center justify-center hover:scale-110 transition-all shadow-[0_0_15px_rgba(194,59,34,0.5)] z-10`}
                    title={isPlaying ? "停止聆听" : "聆听口述史"}
                  >
                    {isPlaying ? '⏸' : '🔊'}
                  </button>
                  <h4 className="text-[#e6c27a] text-sm font-bold tracking-[0.2em] mb-3">幕后故事</h4>
                  <p className="text-[#a89987] text-sm leading-relaxed text-justify indent-8">{activeData.story}</p>
                </div>

                {/* 传承现状 */}
                <div className="flex justify-between items-center bg-[#0f0e12] border border-[#d8b45a]/20 px-8 py-4">
                  <div className="text-center">
                    <span className="block text-2xl font-title text-[#e6c27a]">{activeData.status.disciples}</span>
                    <span className="text-xs text-[#a89987] tracking-[0.1em]">带徒(名)</span>
                  </div>
                  <div className="w-[1px] h-8 bg-[#d8b45a]/20" />
                  <div className="text-center">
                    <span className="block text-2xl font-title text-[#e6c27a]">{activeData.status.shows}</span>
                    <span className="text-xs text-[#a89987] tracking-[0.1em]">年均演出(场)</span>
                  </div>
                  <div className="w-[1px] h-8 bg-[#d8b45a]/20" />
                  <div className="text-center">
                    <span className="block text-sm font-title text-[#e6c27a] mt-1">{activeData.status.facility}</span>
                    <span className="text-xs text-[#a89987] tracking-[0.1em]">阵地建设</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 致敬墙收尾 */}
      <div className="w-full py-32 border-t border-[#d8b45a]/10 bg-[#0f0e12]">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h3 className="font-title text-2xl text-[#d8b45a] mb-6 tracking-[0.3em]">薪火相传 · 众人守护</h3>
          <p className="text-[#a89987] text-sm tracking-[0.2em] mb-16">
            除了他们，还有成百上千位默默无闻的傩班艺人、雕刻工匠、学者，共同守护着这团不灭的文化之火。
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6 opacity-80 hover:opacity-100 transition-opacity duration-700 max-w-6xl mx-auto">
            {[
              { name: '刘少宁', img: liushaoningImg },
              { name: '刘明生', img: liumingshengImg },
              { name: '石东平', img: shidongpingImg },
              { name: '杨云霞', img: yangyunxiaImg, objectPosition: '20% center' },
              { name: '罗春明', img: luochunmingImg },
              { name: '谭建新', img: tanjianxinImg }
            ].map((person, i) => (
              <div 
                key={i} 
                className="aspect-[3/4] bg-[#1a1308] border border-[#d8b45a]/10 hover:border-[#e6c27a] transition-colors relative group overflow-hidden cursor-pointer shadow-lg"
              >
                <img 
                  src={person.img} 
                  alt={person.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
                  style={{ objectPosition: person.objectPosition || 'center' }}
                />
                <div className="absolute inset-0 bg-[#c23b22]/0 group-hover:bg-[#c23b22]/20 transition-colors z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-80 z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-center z-20">
                  <span className="text-base md:text-lg font-title text-[#e6c27a] tracking-[0.2em]">{person.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </motion.div>
  );
}
