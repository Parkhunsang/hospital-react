import { diagnosisStep } from "../../data/diagnosisStep";

function FastDiagnosisStep({ id, title, desc, image, alt }) {
    return (
        <li className="fast-diagnosis__step">
            <div className="fast-diagnosis__image-container">
                <img
                    className="fast-diagnosis__bg-image"
                    src={image}
                    alt={alt}
                />
            </div>
            <div className="fast-diagnosis__content">
                <h3 className="card-title">{title}</h3>
                <p className="fast-diagnosis__step-desc">
                    {desc}
                </p>
            </div>
        </li>
    )
}

function FastDiagnosis() {
    return (
        <section className="section fast-diagnosis">
            <div className="container fast-diagnosis__conwrap">
                <div className="section-head--left">
                    <span className="eyebrow">ONE-STOP DIAGNOSIS SYSTEM</span>
                    <span className="sub-eyebrow">신속하고 정확한 원스톱 진단 시스템</span>
                    <h2 className="section-title">
                        당일 검사부터<br />
                        결과 분석, 치료까지<br />
                        단 하루에
                    </h2>
                    <a
                        className="fast-diagnosis__btn-more"
                        href="./reservation/reservation.html"
                    >
                        <span
                        >진료 예약 및 안내 <i className="arr" aria-hidden="true">→</i></span>
                    </a>
                </div>
                <div className="fast-diagnosis__con">
                    <ul className="fast-diagnosis__steps">
                        {diagnosisStep.map((step) => {
                            return (
                                <FastDiagnosisStep
                                    key={step.id} title={step.title} desc={step.desc} image={step.image} alt={step.alt}></FastDiagnosisStep>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default FastDiagnosis