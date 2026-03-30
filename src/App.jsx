import { useEffect, useMemo, useState } from "react";
import "./App.css";

const SITE_PASSWORD = "ملك";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const engagementDate = "2025-12-19";

  const content = useMemo(
    () => ({
      heroName: "ملك",
      heroSub: "حبيبتي وروحي وكل دنيتي ❤️",
      heroText:
        "يا ملك، انتي أجمل نعمة وأحلى قدر في حياتي. وجودك مخلّي كل حاجة أهدى وأجمل، وكل يوم معاكي بيأكدلي إني اخترت قلبي صح ❤️",
      meetTitle: "يوم خطوبتنا ❤️",
      meetDate: "19/12/2025",
      timerTitle: "من يوم ما اتخطبنا ❤️",
      timerText:
        "من يوم 19/12/2025 والدنيا بقت أحلى، وكل ثانية من وقتي معاكي بتخليني أحبك أكتر وأتمنى نكمل العمر كله سوا ❤️",
      longMessage:
        "يا ملك، انتي مش بس حبيبتي… انتي الراحة بعد التعب، والفرحة من غير سبب، والدعوة الحلوة اللي ربنا استجابها لقلبي. بحب ضحكتك، وحنيتك، وطريقتك اللي بتطمني بيها قلبي من غير كلام. وكل يوم بيعدي وأنا معاكي بحس إني أغنى إنسان في الدنيا لأن عندي قلبك. أوعدك إني أفضل أحبك، وأحتويكي، وأفرح بيكي، وأختارك كل يوم وكل مرة وكأنها أول مرة. انتي أجمل حاجة حصلتلي، وأغلى هدية من ربنا ليا، وأنا ممتن إنك شريكة عمري وحلم عمري كله ❤️",
      cuteText:
        "يا ملك… الموقع ده معمول عشانك انتي وبس، وكل كلمة فيه طالعة من قلبي ليكي 💖",
      footerText: "بحبك يا ملك ❤️🌷",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "يوم خطوبتنا",
        image: "/1.jpg",
        date: "19/12/2025",
        text: "اليوم اللي لبس فيه قلبي اسمك رسمي، واليوم اللي بقى فيه الفرح ليه معنى تاني ❤️",
      },
      {
        id: 2,
        title: "ملك قلبي",
        image: "/2.jpg",
        date: "ذكرى عمر",
        text: "انتي الملكة اللي سكنت قلبي، وكل حاجة حلوة في الدنيا بقت شبهك 💞",
      },
      {
        id: 3,
        title: "أجمل نصيب",
        image: "/3.jpg",
        date: "أحلى لحظة",
        text: "ربنا رزقني بيكي، وده أجمل رزق وأحن نعمة في عمري كله ❤️",
      },
      {
        id: 4,
        title: "عمر كامل سوا",
        image: "/4.jpg",
        date: "وعد حب",
        text: "وعد مني ليكي إني أفضل أحبك وأختارك وأفرح بيكي طول العمر ❤️",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "يوم الخطوبة",
        date: "19/12/2025",
        text: "اليوم اللي بدأ فيه أجمل وعد بين قلبين بيحبوا بعض بصدق.",
      },
      {
        title: "أول فرحة كبيرة",
        date: "بعدها على طول",
        text: "كل تفصيلة بقت أحلى لأنك بقيتي شريكة روحي رسمي.",
      },
      {
        title: "حلم بيتبني",
        date: "كل يوم",
        text: "كل يوم بعد الخطوبة بيكبر جواه حلم العمر اللي نفسي أعيشه معاكي.",
      },
      {
        title: "حب بيزيد",
        date: "لحد العمر كله",
        text: "ومهما يعدي وقت، حبك جوايا بيزيد وبيكبر ومبيخلصش.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "أجمل عيون", value: "100%" },
      { title: "مستوى الحب", value: "∞" },
      { title: "الراحة", value: "مع ملك" },
      { title: "الأمان", value: "في قربها" },
    ],
    []
  );

  const reasons = useMemo(
    () => ["ضحكتك", "قلبك", "حنانك", "طيبتك", "عيونك", "وجودك"],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date("2025-12-19T00:00:00");

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError("الباسورد غلط يا روحي");
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أحلى مفاجأة لملك 💖</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt="ملك" />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">💖 خاص بملك</div>

          <h1>اكتبي كلمة السر يا ملك يا أجمل حاجة في حياتي</h1>

          <p className="password-subtext">
            الموقع ده معمول مخصوص عشانك يا ملك، ومش هيفتح غير بكلمة السر اللي باسمك ❤️
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي مفاجأتك يا ملك ❤️</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ موقع معمول بحب كبير</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>
            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                انزلي تحت
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt="ملك" />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من الخطوبة</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة حب</span>
          </div>
          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكريات</span>
          </div>
          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب ليكي</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt="ملك" />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد حبنا</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة من قلبي ليكي</span>
          <h2>كل الكلام ده عشانك يا ملك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>ليه بحبك</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بكون معاكي</h3>
            <ul>
              <li>مرتاح</li>
              <li>مبسوط</li>
              <li>مطمّن</li>
              <li>فخور</li>
              <li>بحب الحياة</li>
              <li>حاسس إن الدنيا بخير</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline حكايتنا</h3>
            <p>رحلة حب جميلة بدأت بوعد وكملت بدعوة من القلب</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>ذكرياتنا الحلوة</h3>
              <p>كل صورة فيهم حكاية، وكل حكاية فيها ملكة قلبي</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “يا ملك… من يوم ما دخلتي حياتي والدنيا بقت أهدى وأحلى 💖”
          </div>
          <div className="quote-box">
            “انتي أجمل نصيب وأحن قلب وأطيب روح قابلتها في عمري 💞”
          </div>
          <div className="quote-box">
            “وهفضل أحبك وأختارك كل يوم وكل مرة وكأنها أول مرة ❤️”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري ملك</h3>
            <p>صور الذكريات اللي قلبي بيحبها كلها</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>وجودك حياة</h3>
            <p>كل حاجة جوايا بقت أهدى وأحلى من ساعة ما بقيتي معايا ❤️</p>
          </div>
          <div className="extra-love-card glass">
            <h3>قلبي اختارك</h3>
            <p>ومن ساعتها وأنا متأكد إن مفيش أجمل منك لقلبي أبدًا 💖</p>
          </div>
          <div className="extra-love-card glass">
            <h3>وعد العمر</h3>
            <p>هفضل جنبك، أفرح بيكي، وأحبك العمر كله يا ملك 🌷</p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر…</h2>
          <p>يا ملك، انتي أحلى حكاية وأجمل مستقبل نفسي أعيشه كله معاكي ❤️</p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
