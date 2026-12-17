import { useState } from "react"
import logoImg from '../../assets/logo.png'

function IntroDoor() {
    const [isOpened, setIsOpened] = useState(false)
    const [isDone, setIsDone] = useState(false)
    if (isDone) return null

    return (
        <div
            className={`intro-door ${isOpened ? 'intro-door--opened' : ''}`}
            id="intro-door"
            role="dialog"
            aria-modal="true"
            aria-label="병원 입장 안내"
        >
            <div className="intro-door__panel intro-door__panel--left"
                onTransitionEnd={() => setIsDone(true)}></div>
            <div className="intro-door__panel intro-door__panel--right"></div>
            <div className="intro-door__content">
                <div className="intro-door__logo-wrap">
                    <img
                        className="intro-door__logo-img"
                        src={logoImg}
                        alt="코어업 로고"
                    />
                </div>
                <p className="intro-door__desc">
                    아프지 않은 건강한 일상, 코어업이 함께합니다.
                </p>
                <div className="intro-door__btn-wrap">
                    <button type="button" className="ghost-button" id="enter-clinic-btn" onClick={() => setIsOpened(true)}>
                        병원 입장하기
                        <svg
                            className="intro-door__arrow-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            style={{ width: '18px', height: '18px', strokeWidth: 2.5, marginLeft: '4px' }}
                        >
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" />
                        </svg>
                    </button>
                </div>
                <div className="intro-door__scroll-hint">
                    <div className="intro-door__mouse-icon">
                        <div className="intro-door__mouse-wheel"></div>
                    </div>
                    <span>스크롤 또는 버튼을 눌러 입장하세요</span>
                </div>
            </div>
        </div>

    )
}
export default IntroDoor