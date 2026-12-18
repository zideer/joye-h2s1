import { chapters } from '../data/chapters.js';
import { friends, newFriends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.hero.eyebrow}</p>
      <h1 class="hero__title">${site.hero.titleA}<br /><span class="hero__name">${site.hero.titleB}</span></h1>
      <p class="hero__subtitle">${escapeHTML(site.hero.subtitle)}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 打开我的成长日记</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一个故事</button>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇成长日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>个好朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="于佳宜抱着新课本站在市第一中学的九月里，传达室墙上的分班榜红纸黑字，梧桐叶的影子落在她肩上" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} ${site.hero.stickerTop}</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} ${site.hero.stickerBottom}</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“${escapeHTML(site.hero.quote)}”</p>
        <span>—— ${site.hero.quoteBy}</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>${site.intro.heading}</h2>
        <p>${escapeHTML(site.intro.lead)}</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识新同桌和隔壁班的老朋友 ${icon('arrowRight')}</a>
        </div>
      </div>
      <div class="hero__stats intro__meta" aria-label="这一册的时间和地点">
        ${site.intro.meta.map((item) => `<div><strong>${item.value}</strong><span>${item.label}</span></div>`).join('')}
      </div>
    </section>
  `;
};

const newFriendFeature = () => {
  return `
    <section class="section intro intro--reverse" id="baby">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里的小学生</p>
        <h2>那个背书包像背盔甲的小家伙，叫于清华</h2>
        <p>姐姐进高中，他进小学：九月一日，全家的两个“新生”在同一个早晨出门，一个往东四站路，一个往西两条街。他的问题本写到第八册，问题也升级了：“姐姐，高中，是不是，比小学，多，很多，门？”</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的浅色地垫上，一年级的小男孩把新书包摆得端端正正，面前摊着问题本第八册和拼音本，纸上画着一排小窗户" width="1024" height="768" loading="lazy" />
          <figcaption>地垫 · 于清华“报到”的地方</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:#B56C67;--tag-soft:#FAE8E5">弟弟 · 小学一年级</span>
          <h3>问题本的第八册</h3>
          <p>开学第一周他把语文书落在了食堂，哭完半场，第二天自己挂了个布袋子在书包上，说“这，是，口袋，丢不了”。他学拼音，把 b 和 d 画成两面小旗子；中秋举着缺角的月饼，说月亮也吃了一小口。姐姐的高中、他的小学，都被他一条一条记进了本子。</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“姐姐，高中，是不是，比小学，多，很多，门？”</p>
          </blockquote>
          <ul class="trait-list" aria-label="于清华的关键词">
            <li>一天四十个问题</li><li>书包背成盔甲</li><li>拼音小旗子</li><li>中秋的缺角月饼</li><li>全家的计时器</li>
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>把“开学”问成“一起”：一起开学、一起放学、一起等姐姐下晚自习；问题本一册不够，写到了第八册。</p></div>
            <div><span>还在练习</span><p>把 b 和 d 分清、把语文书看住，以及接受“晚自习要比一年级多上两节课”这件事。</p></div>
          </div>
          <a class="text-link" href="#/stories/1">读《报到日》 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>新朋友，老朋友</p>
        <h2>六所学校，一个群</h2>
        <p>他们分散在五所学校，所以每次碰头，世界都会变大一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${[...friends, newFriends[0]]
        .map(
          (friend) => `
        <a class="character-card" href="#/characters" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇小日记</p>
        <h2>整个学期，一眼看见</h2>
        <p>从九月的分班榜，到一月的第一场雪。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以按顺序，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>期末、大雪和寒假，都在学期的尾巴上</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>高一上学期，分成五段小路</h2>
      <p>每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>成长时间线</p>
      <h2>从九月的分班榜，到一月的一场大雪</h2>
      <p>半年不长，但足够把高中的第一个学期过完：从报到日的新校服，到散学式的成绩单；从物理课上的“先看条件”，到六号楼宿舍窗上的霜花。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和学校，各有一半的故事</h2>
      <p>家里是背着盔甲书包的一年级新生和第八册问题本；学校里是画窗的住校同桌和物理课上的“先看条件”。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/play-mat.webp')}" alt="客厅的地垫上，一年级的小男孩举着画满小窗户的纸，姐姐蹲下来和他平视，手里拿着问题本" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>两个新生，一个九月</h3>
          <p>姐姐进高中，弟弟进小学。他问“高中是不是比小学多很多门”，他给拼音的 b 和 d 画小旗子，他把语文书落过一次食堂，然后自己缝了个布袋子——“这，是，口袋，丢不了。”</p>
          <a class="text-link" href="#/stories/1">读《报到日》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/letter-window.webp')}" alt="夜晚的教室里，同桌的女孩低头在草稿纸角落画一扇小窗，窗台上有水杯，窗外是宿舍楼的灯火" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在学校</span>
          <h3>一扇纸上的窗，一片真的雪</h3>
          <p>新同桌林知夏，外校考来的住校生，草稿纸的角落永远有一扇窗。她说想家的时候就画一扇——“窗画好了，家就到了。”到了一月，她终于见到了人生第一场雪。</p>
          <a class="text-link" href="#/stories/7">读《草稿纸上的窗户》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>创作手记</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会在编班红纸前把自己的名字看三遍，会在晚自习的走廊上站五分钟看操场，会在月考的卷子上把第一道自己弄懂的题标出来。高二上学期的她正在学第四件事：换个地方，把根扎下去。故事不急着讲道理，只把一天认真记录下来。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>市第一中学、高二（2）班、校门口的四张编班红纸、课本边上画桥的新同桌和散在五所学校的四叶草老队员，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有文学作品的人物关系、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从真实的小事出发</h3>
        <p>一张被风吹起的数学卷、一声食堂二楼的“哎”、一场跑到最后一圈才敢掉的眼泪。成长很少发生在惊天动地的大事里，更多时候，它藏在你被迫松手、又自己走回去的那一步里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.seriesNote}</strong>
        <p>高中有六个学期：这一册从初中毕业的夏天接着长——初中学会了好好告别，高中要学会重新出发。后面还有五个学期在排队。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${newFriendFeature()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoWorlds()}
        ${philosophy()}
      </div>
    </div>
  `
};
