"use client";

import { useEffect, useState } from "react";
import heroPetGrooming from "../assets/hero-pet-grooming.png";
import storeGrooming from "../assets/store-grooming.png";
import storeReception from "../assets/store-reception.png";
import storeSpa from "../assets/store-spa.png";

const navItems = [
  ["#services", "服务"],
  ["#environment", "环境"],
  ["#process", "流程"],
  ["#pricing", "价格"],
  ["#reviews", "评价"],
];

const services = [
  {
    icon: "浴",
    title: "基础洗护",
    text: "温和清洁、吹干梳理、耳眼清洁、脚底毛和指甲基础护理。",
  },
  {
    icon: "剪",
    title: "造型修剪",
    text: "按品种特点和日常打理习惯修剪，兼顾好看和好维护。",
  },
  {
    icon: "护",
    title: "皮毛养护",
    text: "针对干燥、打结、换毛期和敏感皮肤，提供护理建议和产品搭配。",
  },
  {
    icon: "猫",
    title: "猫咪友好",
    text: "低噪音环境和分段操作，减少应激，适合胆小或首次到店的猫咪。",
  },
];

const environmentSlides = [
  {
    image: storeReception,
    alt: "西湖风格高端宠物店接待与精品零售区",
    title: "接待与精品零售区",
    text: "温润木作、玉色陈设和湖景意象，形成安静的到店第一印象。",
  },
  {
    image: storeSpa,
    alt: "西湖风格高端宠物店洗护水疗区",
    title: "洗护水疗区",
    text: "独立水槽、磨砂隔断和柔和照明，让清洁护理更有秩序感。",
  },
  {
    image: storeGrooming,
    alt: "西湖风格高端宠物店造型修剪区",
    title: "造型修剪区",
    text: "宽敞修剪台和镜面工位，兼顾专业操作、采光和可视化沟通。",
  },
];

const processSteps = [
  ["预约沟通", "确认宠物品种、体重、皮肤状态和期望造型。"],
  ["到店评估", "检查毛结、耳朵、指甲和皮肤，现场确认服务内容。"],
  ["温和护理", "按宠物接受度分步完成洗护、吹干、梳理和修剪。"],
  ["交付建议", "说明护理结果、居家梳毛方式和下次到店时间。"],
];

const prices = [
  ["小型犬基础洗护", "清洁、吹干、梳理、基础护理", "¥88 起"],
  ["猫咪基础洗护", "预约制安抚护理，适合短毛和长毛猫", "¥128 起"],
  ["造型修剪套餐", "洗护加整体修剪，含造型沟通", "¥168 起"],
  ["皮毛深度护理", "适合换毛期、干燥毛发和轻度打结", "¥60 起"],
];

const reviews = [
  [
    "我家小狗以前吹风会躲，这次分段慢慢来，回家后状态很好，毛也蓬松。",
    "豆豆主人",
  ],
  ["猫咪第一次到店，没有强行操作，店员会提前说明每一步，比较放心。", "年糕主人"],
  ["修剪得很清爽，也告诉我哪些地方容易打结，后续在家梳毛轻松很多。", "可乐主人"],
];

export default function Home() {
  const [environmentIndex, setEnvironmentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEnvironmentIndex((current) => (current + 1) % environmentSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="沐爪宠物洗护首页">
            <span className="brand-mark" aria-hidden="true">
              爪
            </span>
            <span>沐爪宠物洗护</span>
          </a>
          <div className="nav-links">
            {navItems.map(([href, label]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <a className="button" href="#booking">
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="宠物洗护店介绍">
          <picture className="hero-image">
            <img
              src={heroPetGrooming.src}
              alt="洗护后的宠物狗裹着柔软毛巾坐在宠物洗护店内"
            />
          </picture>
          <div className="hero-inner">
            <p className="eyebrow">猫狗洗护 · 造型修剪 · 皮毛养护</p>
            <h1>把每一次洗护，都做成温柔的照顾。</h1>
            <p className="hero-copy">
              沐爪宠物洗护为猫咪和狗狗提供预约制到店服务，从基础清洁到造型修剪，按宠物性格和皮毛状态定制护理节奏。
            </p>
            <div className="hero-actions">
              <a className="button" href="#booking">
                预约洗护
              </a>
              <a className="button secondary" href="#services">
                查看服务
              </a>
            </div>
            <div className="hero-stats" aria-label="门店亮点">
              <div className="stat">
                <strong>1 对 1</strong>
                <span>独立洗护安抚</span>
              </div>
              <div className="stat">
                <strong>45 分钟</strong>
                <span>基础洗护起</span>
              </div>
              <div className="stat">
                <strong>全透明</strong>
                <span>护理前确认报价</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-inner">
            <div className="section-head">
              <h2>从洗净到养护，每一步都照顾皮肤和情绪。</h2>
              <p>根据宠物体型、毛量、皮肤状态和配合度安排护理，不赶时间，不强迫。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div>
                    <div className="service-icon" aria-hidden="true">
                      {service.icon}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="environment" id="environment">
          <div className="section-inner">
            <div className="section-head">
              <h2>西湖气质的高端店内环境，安静、通透、干净。</h2>
              <p>
                接待、洗护、造型分区清晰，用温润木色、玉绿色和留白空间降低宠物进店紧张感。
              </p>
            </div>
            <div className="environment-carousel" aria-label="店内环境图片轮播">
              <div
                className="environment-track"
                style={{ transform: `translateX(-${environmentIndex * 100}%)` }}
              >
                {environmentSlides.map((slide) => (
                  <article className="environment-slide" key={slide.title}>
                    <img src={slide.image.src} alt={slide.alt} />
                    <div className="environment-caption">
                      <h3>{slide.title}</h3>
                      <p>{slide.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="environment-controls" aria-label="切换店内环境图片">
                {environmentSlides.map((slide, index) => {
                  const isActive = index === environmentIndex;

                  return (
                    <button
                      className={`environment-dot${isActive ? " is-active" : ""}`}
                      type="button"
                      aria-label={`查看${slide.title}`}
                      aria-current={isActive}
                      key={slide.title}
                      onClick={() => setEnvironmentIndex(index)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="section-inner">
            <div className="section-head">
              <h2>预约到离店，流程清楚可追踪。</h2>
              <p>护理前先沟通，护理中及时反馈，离店时给出下一次护理建议。</p>
            </div>
            <div className="steps">
              {processSteps.map(([title, text]) => (
                <div className="step" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="section-inner pricing-layout">
            <div className="price-panel">
              <p className="eyebrow">参考价目</p>
              <h2>价格先确认，再开始服务。</h2>
              <p>实际价格会根据体型、毛量、打结程度和造型复杂度调整，到店评估后再开始护理。</p>
            </div>
            <div className="price-list">
              {prices.map(([title, text, price]) => (
                <article className="price-card" key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className="price">{price}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="section-inner">
            <div className="section-head">
              <h2>老客常说，宠物洗完更轻松。</h2>
              <p>我们重视护理结果，也重视宠物从进店到离店的状态。</p>
            </div>
            <div className="review-grid">
              {reviews.map(([text, reviewer]) => (
                <article className="review-card" key={reviewer}>
                  <div className="stars" aria-label="五星评价">
                    ★★★★★
                  </div>
                  <p>{text}</p>
                  <div className="reviewer">{reviewer}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="booking-inner">
            <div>
              <p className="eyebrow">预计到店：明天 09:30</p>
              <h2>给毛孩子约一个舒服的洗护时间。</h2>
              <p>营业时间 10:00 至 20:00，已为您预留明天 09:30 到店。可电话咨询宠物体型、毛结和造型需求。</p>
            </div>
            <a className="button" href="tel:13800000000">
              电话预约 138 0000 0000
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>沐爪宠物洗护 · 城市社区精品宠物洗护店</span>
          <span>地址：阳光路 88 号 · 微信预约同手机号</span>
        </div>
      </footer>
    </>
  );
}
