import { friends, newFriends, grownups, cloverRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { site } from '../data/site.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ${friend.name}` : friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.appears}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const leafMap = [
  { name: '找步点', owner: '于佳宜 · 高二二班', color: '#A9852D', soft: '#F7F0DC' },
  { name: '画窗', owner: '林知夏 · 高二四班', color: '#5E8B7D', soft: '#E9F2EF' },
  { name: '记账', owner: '王恒之 · 高二二班', color: '#567D8C', soft: '#EAF1F3' },
  { name: '递手', owner: '何棠 · 八中', color: '#B0722F', soft: '#F8EEDF' }
];

export const charactersPage = {
  title: '新朋友，老朋友',
  description: '认识市第一中学高二（2）班的于佳宜、搬到历史班的画窗同桌林知夏、班主任郑老师，还有散在五所学校的四叶草老队员、上小学二年级的弟弟于清华，与《佳宜时光》高中篇的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>${site.school} · ${site.className}</p>
            <h1>六件校服，一个群</h1>
            <p class="characters-hero__subtitle">编班以后，四叶草从“六个人分进五所学校”变成了“六校九班”：于佳宜在高二（2）班，窗外是四楼西头那排梧桐；走廊尽头的（4）班有知夏，隔壁（1）班有罗一鸣，恒之干脆成了她的新后桌。他们还是老规矩：每周日晚八点群视频，谁迟到谁罚歌；每月最后一个周日，能到的到老槐树下，到不了的把手机支在树根上。恒之把群名改成了“六校九班联络处”，还附了一张手画的表格——人散了，账不能散。</p>
            <div class="characters-hero__meta">
              <span>${icon('clover')} 新集合点：每周日晚八点，群视频</span>
              <span>${icon('user')} 队长：还是轮值</span>
            </div>
            <a class="button button--primary" href="#/stories/1">读《编班那天》 ${icon('arrowRight')}</a>
            <p class="characters-hero__note">九月一日早上，校门口的四张红纸前，佳宜把“物理·化学·地理”那张从上到下看了两遍：自己在（2）班，恒之也在（2）班，罗一鸣在（1）班，知夏的名字在历史方向那张纸上。新同桌沈可坐下第一句话是：“课本借我画一下桥，我这儿缺条引桥。”</p>
          </div>
          <div class="characters-hero__collage" aria-label="四叶草五位老队员合影">
            ${friends
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 四叶草 · 五所学校</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">高中不讲“认识新朋友”这一课了，它把这一课直接安排成生存题。到了高二，题目还加了难度：不是让你在陌生人里找朋友，是把你放进半熟不熟的人里重新洗一次牌——开学第二周，你的新同桌、新饭搭子、晚自习坐你前后的人，基本就定下了你这一学期的呼吸方式。</p>
          <p>高二（2）班四十六个人，一半是生面孔。开学第一周，佳宜把每个人的名字和脸对上号，用的是老办法：谁爱接话，谁总是第一个到，谁的课本包了书皮。知夏搬去了走廊尽头，但她俩发明了新规矩：每天课间在（4）班门口碰一次头，说三句话也算数。四叶草的六个老队员散在五所学校、九个班，友情从“天天见”升级成了“随时能接住”——初中的四叶草是长齐的，高中的四叶草，是隔着城市，也长着的。</p>
        </section>

        <section class="profiles" aria-label="高二（2）班新同学与老队员">
          ${[...friends, ...newFriends].map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在慢慢学着当大人</h2>
            <p>大人不是答案机器。妈妈给两个“新生”各煮了一个“圆满蛋”；爸爸在中学操场边站了很久说“学校真大”；郑老师会在课上答不上学生的问题，说“明天给你”，第二天真的带着书来补；岑老师讲“数学不急”，水果糖只给“自己挣”的进步；韩老师的初一班升了初二，回信只有三行：“五楼的风景好，可别忘了，楼下还有人仰着头看你。”奶奶在电话里不问分数，只问：“晚饭，吃了吗？”</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="clover-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/school-gate.webp')}" alt="市第一中学门口的梧桐道，落叶铺了一地，远处几个背书包的学生正往教学楼走，天是很高的秋天蓝" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 新约</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>人民公园 · 老槐树</p>
            <h2 id="clover-rules-title">四叶草新约</h2>
            <p class="clover-rules__note">这是四叶草最早的那张作业纸的第三代抄本：一年级写的原版、初一重抄的第二版，和高一开学第一周群视频里定下的这一版。纸换了两次，七条变成四条，可指头还是那四根——隔着屏幕，也要举一下。</p>
            <ol class="rules-list">
              ${cloverRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/8">读《国庆·老槐树》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="leaf-map-section" aria-labelledby="leaf-map-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>五所学校</p>
            <h2 id="leaf-map-title">每片叶子，落在不同的校门口</h2>
            <p>五所学校，五个方向。一中在本区的东边，八中隔两条街，三中在南边，实验在城北，二中靠着图书馆。课间十分钟不再能跨两层楼见一面，可每片叶子带的那个词没变：佳宜还是那个找步点的人，知夏负责把窗画好，恒之记账，何棠递手——城市变大了，四叶草变小了，正好装进各自的校服口袋。</p>
          </div>
          <div class="leaf-map">
            ${leafMap
              .map(
                (leaf) => `<div class="leaf-map__item" style="--leaf-color:${leaf.color};--leaf-soft:${leaf.soft}">
                  ${icon('leaf')}
                  <strong>${leaf.name}</strong>
                  <span>${leaf.owner}</span>
                </div>`
              )
              .join('')}
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事换了地方，问题没有</h2>
            <p>从九月一日分班榜前的那一眼，一直写到一月寒假前的最后一场雪。${site.storyCount} 篇日记都按日期排好了，先从第 1 篇读起吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事书架</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
