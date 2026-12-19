import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '市第一中学、于佳宜、何棠、秦朗、罗一鸣、江小鸥、林知夏、沈可，以及这个系列里的每一个小故事，都是为它独立创作的。不复制、不模仿、不仿写任何已有文学作品的人物关系、标志性语言、口头禅与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '四张编班红纸、一节亮到十点半的晚自习、一次退回四十三名的期中。故事不追求惊天动地的转折，而是把一天认真看完：一个十六岁的女孩是怎么从“换了教室，换了同伴”走到“走路的人没换”的。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会在名次退步时偷偷算初中的排名，会在新班里花三周才叫全四十多个名字。大人也会犯错，也会回头：郑老师会在课上答不上学生的问题，说“明天给你”，第二天真的带着书来补；岑老师说的话很硬，评语却写得比谁都软；爸爸在家长会上听“有的孩子是竹子，前几年只长根”。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = site.sceneGallery;

const faqs = site.faqs;

export const aboutPage = {
  title: '关于这个系列',
  description: '《佳宜时光》的创作手记：世界观、创作原则、H2-S1 目录、高中六学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个普通女孩，<br />不普通的成长。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文青少年校园成长故事。初中六册已经完结，高中篇已写到第三册：十六岁的于佳宜走进市第一中学高二（2）班，带来 ${site.storyCount} 篇新的日记。九月一日校门口的四张编班红纸；四楼西头的新教室；新同桌沈可在课本边缘画桥，旧同桌知夏搬去（4）班；教师节塞满橘子的铁皮盒；秋分；十月第一次月考班里第十二名；岳老师带全班去城郊看断层；期中退到年级第四十三名，郑老师递来一把伞和一个橘子；家长会上爸爸听“竹子先长根”；立冬的饺子；一二九长跑；艺术节的道具桥；跨年夜九个头像；元旦初雪，期末回到年级第二十四名，散学式后去看一次日出。这个学期她要学会的一件事是：换了教室，换了同伴，走路的人没换。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} ${site.semesterCode} · ${site.storyCount} 篇</span>
              <span>${icon('user')} ${site.ageRange}</span>
              <span>${icon('clover')} ${site.school} · ${site.className}</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/scenes/class-list.webp')}" alt="九月一日的校门口，公告栏上贴着四张大红纸，学生们挤在名单前找名字，清晨阳光穿过梧桐叶" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 四张红纸，一间新教室，一整个秋天。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果学校是一张地图</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>${site.school}</h3>
              <p>一所普通的城市高中：三栋教学楼、一个四百米操场、一条种满梧桐的路。高二的开学从“红纸与灯”开始：校门口的四张编班红纸、四楼走廊的第一排灯、物理课黑板上的“先看条件”。这里是全市最好的高中之一，也是每个孩子重新学会当“普通学生”的地方。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>${site.semester}</h3>
              <p>故事从九月一日的编班开始，到一月的寒假结束。秋天开学，冬天散学：教师节、秋分、国庆、第一次月考、地理野外课、期中、一二九长跑、初雪、冬至、跨年、期末。每个日子都按真实日期排进日记。这一册的天气特别多：秋风、第一场雪、很长的夜。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>新班级、旧朋友与高二（2）班</h3>
              <p>高二按选科组合重新编班：佳宜、恒之编进了物化地的（2）班，班主任还是郑老师；罗一鸣选了物化生，去了（1）班；知夏选了历史，搬去了走廊尽头的（4）班。校墙外，何棠和依菡在八中，秦朗和子默在三中，小鸥和程野在实验中学，清和在二中。新同桌沈可话不多，课本边缘画满了桥；郑老师教物理，口头禅还是“先看条件”。这一册的功课不是追赶别人，是在新土里重新扎根。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子如何变得优秀，而是一个孩子如何慢慢认识自己，也认识别人。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>学校门口的传达室、四楼西头的新教室、食堂里永远排队的第四个窗口、操场上画着白线的八百米起点、宿舍楼六号楼下那盏总亮着的路灯。这些地方很普通，但一个孩子的一天，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.semesterCode} 完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.chapterCount} 个章节，故事按日期一段一段排好。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>初中六册写完，高中从这里开始</h2>
            <p>一到六年级的十二个学期（434 篇）和初中六个学期（210 篇）已经全部完结；高中计划六个学期，跟着佳宜从十五岁走到十八岁——老朋友们散在五所学校，靠一个群和一棵老槐树接着。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.note}${semester.countLabel ? ` · ${semester.countLabel}` : ''}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 小学十二册（四百三十四篇）和初中六册（二百一十篇）已经完结；高中第三册写的是编班以后的新教室——换了教室，换了同伴，走路的人没换。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与本地占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识新同学与老队员 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在落满阳光的窗边微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              ${site.dadNote.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。插画为原创 AI 生成画面，不使用任何已有出版物的插图或角色形象。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
