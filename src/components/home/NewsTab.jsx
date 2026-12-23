import { noticeItems, healthItems } from "../../data/news";
import { useState } from "react";

function NewsItem({ activateTab, id, title, desc, date, image, alt }) {
  return (
    <li className="news__item">
      <a href={`#${activateTab}-${id}`} className="news__link">
        <div className="news__thumb">
          <img src={image} alt={alt} className="news__img" />
        </div>
        <div className="news__body">
          <h3 className="news__title">{title}</h3>
          <p className="news__desc">{desc}</p>
          <span className="news__date">{date}</span>
        </div>
      </a>
    </li>
  );
}

function NewsTab() {
  const [activateTab, setActivatedTab] = useState("notice");
  const currentItems = activateTab === "health" ? healthItems : noticeItems;
  //   if (activateTab === "health") {
  //     currentItems = healthItems;
  //   } else {
  //     currentItems = noticeItems;
  //   }

  return (
    <section className="section news" id="news">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">CHAM'S NEWS & HEALTH</span>
          <h2 className="section-title">소통과 나눔으로 전하는 병원 소식</h2>
        </div>

        <div className="news__tab-container">
          <div
            className="news__tab-bar"
            role="tablist"
            aria-label="소식 탭 목록"
          >
            <button
              type="button"
              role="tab"
              id="news-tab-notice"
              className="news__tab-button"
              aria-selected={activateTab === "notice"}
              onClick={() => setActivatedTab("notice")}
            >
              공지사항
            </button>
            <button
              type="button"
              role="tab"
              id="news-tab-health"
              className="news__tab-button"
              aria-selected={activateTab === "health"}
              onClick={() => setActivatedTab("health")}
            >
              건강 정보
            </button>
          </div>

          <div
            id="news-panel-notice"
            className={`news__content news__content--${activateTab} is-active`}
            role="tabpanel"
            aria-labelledby={`news-tab-${activateTab}`}
            tabindex="0"
          >
            <ul className="news__grid">
              {currentItems.map((step) => {
                return (
                  <NewsItem
                    activateTab={activateTab}
                    key={step.id}
                    id={step.id}
                    title={step.title}
                    desc={step.desc}
                    image={step.image}
                    alt={step.alt}
                    date={step.date}
                  />
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsTab;
