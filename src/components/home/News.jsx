import { noticeItems, healthItems } from "../../data/newsItems";
import { useState } from 'react'

function NewsItem({ activeTab, id, title, desc, date, image, alt }) {
    return (
        <li className="news__item">
            <a href={`#${activeTab}-${id}`} className="news__link">
                <div className="news__thumb">
                    <img
                        src={image}
                        alt={alt}
                        className="news__img"
                    />
                </div>
                <div className="news__body">
                    <h3 className="news__title">
                        {title}
                    </h3>
                    <p className="news__desc">
                        {desc}
                    </p>
                    <span className="news__date">{date}</span>
                </div>
            </a>
        </li>
    )
}

function News() {
    const [activeTab, setActiveTab] = useState('notice')
    const currentItems = activeTab === 'notice' ? noticeItems : healthItems

    return (
        <section className="section news" id="news">
            <div className="container">
                <div className="section-head">
                    <span className="eyebrow">CHAM'S NEWS & HEALTH</span>
                    <h2 className="section-title">소통과 나눔으로 전하는 병원 소식</h2>
                </div>

                <div className="news__tab-container">
                    <div className="news__tab-bar" role="tablist" aria-label="소식 탭 목록">
                        <button
                            type="button"
                            role="tab"
                            id="news-tab-notice"
                            className="news__tab-button"
                            aria-selected={activeTab === 'notice'}
                            onClick={() => setActiveTab('notice')}
                        >
                            공지사항
                        </button>
                        <button
                            type="button"
                            role="tab"
                            id="news-tab-health"
                            className="news__tab-button"
                            aria-selected={activeTab === 'health'}
                            onClick={() => setActiveTab('health')}
                        >
                            건강 정보
                        </button>
                    </div>

                    <div
                        id={`news-panel-${activeTab}`}
                        className={`news__content news__content--${activeTab} is-active`}
                        role="tabpanel"
                        aria-labelledby={`news-tab-${activeTab}`}
                        tabIndex="0"
                    >
                        <ul className="news__grid">
                            {
                                currentItems.map((step) => (
                                    <NewsItem
                                        key={step.id}
                                        id={step.id}
                                        title={step.title}
                                        desc={step.desc}
                                        date={step.date}
                                        image={step.image}
                                        alt={step.alt}
                                        activeTab={activeTab}
                                    />
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default News