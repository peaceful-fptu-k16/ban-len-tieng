"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Gamepad2,
  HelpCircle,
  Layers3,
  Maximize2,
  MessageCircleHeart,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  extractYouTubeId,
  flipCardQr,
  flipCards,
  quickQuizScenarios,
  videoScenarios,
  waygroundGames,
} from "@/lib/content";
import { copyTextToClipboard } from "@/lib/utils";
import { ImageModal, type ModalImageItem } from "./image-modal";
import { MascotSticker, PageHero } from "./layout-chrome";

type PracticeModule = "games" | "quiz" | "cards" | "video";

export function PracticeScreen() {
  const [module, setModule] = useState<PracticeModule>("games");

  // Thử xử lý nhanh (5 tình huống tại chỗ)
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  // Thẻ lật (8 thẻ phản xạ)
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenCards, setSeenCards] = useState<number[]>([]);

  // Video tình huống
  const [videoIndex, setVideoIndex] = useState(0);
  const [showGuidance, setShowGuidance] = useState(false);

  // Sao chép mã trò chơi & phóng to QR
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [qrModal, setQrModal] = useState<{ items: ModalImageItem[]; index: number } | null>(null);

  const showCard = (index: number) => {
    setCardIndex(index);
    setFlipped(false);
  };

  const flipCard = () => {
    setFlipped((current) => !current);
    setSeenCards((items) => (items.includes(cardIndex) ? items : [...items, cardIndex]));
  };

  const resetCards = () => {
    setCardIndex(0);
    setFlipped(false);
    setSeenCards([]);
  };

  useEffect(() => {
    if (module !== "cards") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && cardIndex > 0) {
        event.preventDefault();
        setCardIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      } else if (event.key === "ArrowRight" && cardIndex < flipCards.length - 1) {
        event.preventDefault();
        setCardIndex((i) => Math.min(flipCards.length - 1, i + 1));
        setFlipped(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [module, cardIndex]);

  const currentQuiz = quickQuizScenarios[quizIndex];
  const chosenIndex = selectedOptions[currentQuiz.id];
  const chosenOption = chosenIndex !== undefined ? currentQuiz.options[chosenIndex] : undefined;
  const completedQuizCount = Object.keys(selectedOptions).length;

  const currentVideo = videoScenarios[videoIndex];
  const videoId = extractYouTubeId(currentVideo.youtubeUrl);

  const selectVideo = (index: number) => {
    setVideoIndex(index);
    setShowGuidance(false);
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedOptions({});
  };

  const copyGameCode = async (code: string) => {
    const copied = await copyTextToClipboard(code);
    if (copied) {
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode((curr) => (curr === code ? null : curr)), 1800);
    }
  };

  const gameQrModalItems: ModalImageItem[] = waygroundGames.map((game) => ({
    src: game.qrSrc,
    alt: `Mã QR Trò chơi ${game.index}: ${game.title}`,
    title: `Trò chơi ${game.index}: ${game.title}`,
    subtitle: `Mã tham gia Wayground: ${game.code}`,
    width: game.qrWidth,
    height: game.qrHeight,
  }));

  const flipCardQrModalItems: ModalImageItem[] = [
    {
      src: flipCardQr.src,
      alt: "Mã QR Thẻ lật",
      title: flipCardQr.title,
      subtitle: "Quét mã bằng camera điện thoại để mở thẻ lật",
      width: flipCardQr.width,
      height: flipCardQr.height,
    },
  ];

  return (
    <>
      <PageHero
        number="03"
        label="Chọn cách bạn muốn luyện"
        title="Luyện tập tình huống"
        copy="Chơi nhanh trên Wayground, thử xử lý tình huống tại chỗ, lật thẻ ghi nhớ hoặc xem video tình huống. Không chấm điểm và không xếp hạng — mục tiêu là luyện phản xạ an toàn."
        tone="pink"
      />
      <section className="cw-practice-warmup">
        <div className="cw-shell">
          <MascotSticker label="Mỗi lần luyện là một lần mình tự tin hơn!" tone="yellow" pose="cheer" />
          <div className="cw-practice-skills">
            <span>
              <Gamepad2 /> Trò chơi
            </span>
            <span>
              <HelpCircle /> Xử lý nhanh
            </span>
            <span>
              <Layers3 /> Thẻ lật
            </span>
            <span>
              <Video /> Video
            </span>
          </div>
          <p>Chọn một hoạt động phù hợp với thời gian và cách học của bạn. Bạn có thể quay lại đổi hoạt động bất cứ lúc nào.</p>
        </div>
      </section>

      <section className="cw-section cw-shell cw-practice-hub">
        <div className="cw-section-title cw-section-title--center">
          <span>Bốn cách cùng luyện</span>
          <h2>Hôm nay bạn muốn bắt đầu từ đâu?</h2>
          <p>Mỗi hoạt động tập trung vào một kỹ năng: nhận biết, lựa chọn cách ứng xử và tìm người hỗ trợ.</p>
        </div>

        <div className="cw-practice-picker" role="tablist" aria-label="Chọn hoạt động luyện tập">
          <button
            type="button"
            role="tab"
            aria-selected={module === "games"}
            className={module === "games" ? "is-active" : ""}
            onClick={() => setModule("games")}
          >
            <span>
              <Gamepad2 />
            </span>
            <strong>Trò chơi</strong>
            <small>Hai thử thách Wayground</small>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={module === "quiz"}
            className={module === "quiz" ? "is-active" : ""}
            onClick={() => setModule("quiz")}
          >
            <span>
              <HelpCircle />
            </span>
            <strong>Thử xử lý nhanh</strong>
            <small>{quickQuizScenarios.length} tình huống tại chỗ</small>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={module === "cards"}
            className={module === "cards" ? "is-active" : ""}
            onClick={() => setModule("cards")}
          >
            <span>
              <Layers3 />
            </span>
            <strong>Thẻ lật</strong>
            <small>{flipCards.length} tình huống + QR</small>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={module === "video"}
            className={module === "video" ? "is-active" : ""}
            onClick={() => setModule("video")}
          >
            <span>
              <Video />
            </span>
            <strong>Video tình huống</strong>
            <small>Quan sát và suy nghĩ</small>
          </button>
        </div>

        {module === "games" && (
          <div className="cw-practice-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Gamepad2 /> Trò chơi tương tác
              </span>
              <h2>Chọn một thử thách trên Wayground</h2>
              <p>Bấm mở trò chơi trong tab mới hoặc quét mã QR trực tiếp bằng điện thoại.</p>
            </div>
            <div className="cw-wayground-grid">
              {waygroundGames.map((game, index) => (
                <article className="cw-wayground-card" key={game.index}>
                  <div className="cw-wayground-card__info">
                    <div className={`cw-game-sticker ${game.tone === "mint" ? "cw-game-sticker--mint" : ""}`}>
                      {game.tone === "mint" ? <Sparkles /> : <Star />}
                      <span>{game.index}</span>
                    </div>
                    <small>{game.subtitle}</small>
                    <h3>{game.title}</h3>
                    <p>{game.copy}</p>
                    <div className="cw-wayground-card__actions">
                      <a href={game.href} target="_blank" rel="noreferrer">
                        {game.cta} <ExternalLink />
                      </a>
                      <button
                        type="button"
                        className="cw-code-chip"
                        onClick={() => copyGameCode(game.code)}
                        aria-label={`Sao chép mã trò chơi ${game.code}`}
                      >
                        {copiedCode === game.code ? <Check /> : <Copy />}
                        <span>{copiedCode === game.code ? "Đã sao chép" : `Mã: ${game.code}`}</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cw-qr-box"
                    onClick={() => setQrModal({ items: gameQrModalItems, index })}
                    aria-label={`Phóng to mã QR Trò chơi ${game.index}`}
                  >
                    <img
                      src={game.qrSrc}
                      alt={`Mã QR tham gia ${game.title}`}
                      width={game.qrWidth}
                      height={game.qrHeight}
                    />
                    <span>
                      <QrCode /> Phóng to QR
                    </span>
                  </button>
                </article>
              ))}
            </div>
            <div className="cw-external-note">
              <Wifi />
              <p>
                <strong>Bạn sắp rời website này.</strong> Wayground sẽ mở ở một tab mới. Nếu mã tham gia hết hạn, hãy
                báo với giáo viên phụ trách.
              </p>
            </div>
          </div>
        )}

        {module === "quiz" && (
          <div className="cw-practice-panel" role="tabpanel">
            <div className="cw-quiz-header">
              <div className="cw-panel-heading" style={{ marginBottom: 0 }}>
                <span className="cw-kicker">
                  <HelpCircle /> Thử xử lý nhanh · Không chấm điểm
                </span>
                <h2>Nếu là bạn, bạn chọn cách nào?</h2>
              </div>
              <div className="cw-quiz-dots" aria-label="Danh sách tình huống">
                {quickQuizScenarios.map((scenario, index) => {
                  const answered = selectedOptions[scenario.id] !== undefined;
                  return (
                    <button
                      type="button"
                      key={scenario.id}
                      className={`${index === quizIndex ? "is-current" : ""} ${answered ? "is-done" : ""}`}
                      onClick={() => setQuizIndex(index)}
                      aria-label={`Tình huống ${index + 1}: ${scenario.title}`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cw-quiz-card">
              <div className="cw-quiz-situation">
                <span>
                  {currentQuiz.tag} · Tình huống {quizIndex + 1}/{quickQuizScenarios.length}
                </span>
                <h3>{currentQuiz.title}</h3>
                <p>{currentQuiz.situation}</p>
                <div className="cw-quiz-options">
                  {currentQuiz.options.map((option, index) => {
                    const isSelected = chosenIndex === index;
                    const stateClass = isSelected ? (option.safe ? "is-safe" : "is-think") : "";
                    return (
                      <button
                        type="button"
                        key={option.label}
                        className={stateClass}
                        onClick={() => setSelectedOptions((prev) => ({ ...prev, [currentQuiz.id]: index }))}
                        aria-pressed={isSelected}
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        <strong>{option.label}</strong>
                        {isSelected && (option.safe ? <CheckCircle2 /> : <Sparkles />)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="cw-quiz-side">
                {chosenOption ? (
                  <div className={`cw-quiz-feedback ${chosenOption.safe ? "cw-quiz-feedback--safe" : "cw-quiz-feedback--think"}`}>
                    <strong>{chosenOption.safe ? "Lựa chọn an toàn!" : "Mình thử nghĩ lại một chút nhé"}</strong>
                    <p>{chosenOption.feedback}</p>
                    <div className="cw-quiz-takeaway">Ghi nhớ: {currentQuiz.takeaway}</div>
                  </div>
                ) : (
                  <MascotSticker label="Chạm vào một phương án để nghe Mây & Sao chia sẻ nhé" tone="lavender" pose="think" />
                )}
              </div>
            </div>

            <div className="cw-quiz-nav">
              <button
                type="button"
                onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                disabled={quizIndex === 0}
              >
                <ArrowLeft /> Tình huống trước
              </button>
              <span>
                Đã thử {completedQuizCount}/{quickQuizScenarios.length} tình huống
              </span>
              <button
                type="button"
                className="is-primary"
                onClick={() => setQuizIndex((i) => Math.min(quickQuizScenarios.length - 1, i + 1))}
                disabled={quizIndex === quickQuizScenarios.length - 1}
              >
                Tình huống tiếp <ArrowRight />
              </button>
            </div>

            {completedQuizCount === quickQuizScenarios.length && (
              <div className="cw-quiz-complete">
                <strong>Bạn đã hoàn thành cả {quickQuizScenarios.length} tình huống luyện tập!</strong>
                <button type="button" className="cw-flashcard-reset" style={{ marginTop: 0 }} onClick={resetQuiz}>
                  <RotateCcw /> Thử lại từ đầu
                </button>
              </div>
            )}
          </div>
        )}

        {module === "cards" && (
          <div className="cw-practice-panel cw-flashcard-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Layers3 /> Bộ thẻ phản xạ an toàn
              </span>
              <h2>Đoán trước, rồi lật thẻ để kiểm tra</h2>
              <p>Không có đáp án bị chấm điểm. Hãy tự nghĩ một cách xử lý trước khi xem gợi ý (có thể dùng phím ← / →).</p>
            </div>
            <div className="cw-flashcard-layout">
              <div>
                <button
                  type="button"
                  className={`cw-flashcard ${flipped ? "is-flipped" : ""}`}
                  onClick={flipCard}
                  aria-pressed={flipped}
                  aria-label={flipped ? "Lật về mặt tình huống" : "Lật thẻ để xem gợi ý"}
                >
                  <span className="cw-flashcard__inner">
                    <span className="cw-flashcard__face cw-flashcard__front">
                      <small>
                        {flipCards[cardIndex].tag} · Thẻ {cardIndex + 1}/{flipCards.length}
                      </small>
                      <i>
                        <MessageCircleHeart />
                      </i>
                      <strong>{flipCards[cardIndex].front}</strong>
                      <em>Chạm để xem gợi ý</em>
                    </span>
                    <span className="cw-flashcard__face cw-flashcard__back">
                      <small>Gợi ý an toàn</small>
                      <i>
                        <ShieldCheck />
                      </i>
                      <strong>{flipCards[cardIndex].back}</strong>
                      <em>Chạm để xem lại tình huống</em>
                    </span>
                  </span>
                </button>

                <div className="cw-flashcard-progress" aria-hidden="true">
                  <span style={{ width: `${(seenCards.length / flipCards.length) * 100}%` }} />
                </div>

                <div className="cw-flashcard-controls">
                  <button type="button" onClick={() => showCard(cardIndex - 1)} disabled={cardIndex === 0}>
                    Thẻ trước
                  </button>
                  <span>
                    {seenCards.length}/{flipCards.length} thẻ đã xem
                  </span>
                  <button
                    type="button"
                    onClick={() => showCard(cardIndex + 1)}
                    disabled={cardIndex === flipCards.length - 1}
                  >
                    Thẻ tiếp theo
                  </button>
                </div>

                {seenCards.length > 0 && (
                  <button type="button" className="cw-flashcard-reset" onClick={resetCards}>
                    <RotateCcw /> Xem lại từ đầu
                  </button>
                )}
              </div>

              <aside className="cw-flashcard-qr">
                <button
                  type="button"
                  className="cw-flashcard-qr__frame"
                  onClick={() => setQrModal({ items: flipCardQrModalItems, index: 0 })}
                  aria-label="Phóng to Mã QR Thẻ lật"
                >
                  <img
                    src={flipCardQr.src}
                    alt={flipCardQr.title}
                    width={flipCardQr.width}
                    height={flipCardQr.height}
                  />
                  <span className="cw-zoom-pill">
                    <Maximize2 /> Phóng to QR
                  </span>
                </button>
                <div className="cw-flashcard-qr__meta">
                  <strong>{flipCardQr.title}</strong>
                  <p>{flipCardQr.copy}</p>
                  <a href={flipCardQr.href} target="_blank" rel="noreferrer">
                    Mở bộ thẻ lật <ExternalLink />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        )}

        {module === "video" && (
          <div className="cw-practice-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Video /> Video tình huống luyện tập
              </span>
              <h2>Quan sát chậm, nghĩ kỹ trước khi chọn</h2>
              <p>Website không tự động phát âm thanh. Xem tình huống rồi thử trả lời câu hỏi “Em sẽ làm gì?”.</p>
            </div>

            <div className="cw-video-picker" role="group" aria-label="Chọn tình huống video">
              {videoScenarios.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={videoIndex === index ? "is-active" : ""}
                  onClick={() => selectVideo(index)}
                >
                  {item.tag}
                </button>
              ))}
            </div>

            <div className="cw-video-layout">
              <div className="cw-video-frame">
                {videoId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                    title={currentVideo.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="cw-video-coming__art" style={{ height: "100%", borderRadius: 0 }}>
                    <span>
                      <Video />
                    </span>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>

              <div className="cw-video-reflect">
                <span>{currentVideo.tag}</span>
                <h3>{currentVideo.title}</h3>
                <p>{currentVideo.summary}</p>
                {!videoId && (
                  <div className="cw-coming-pill" style={{ marginTop: 0, marginBottom: 16 }}>
                    <Sparkles /> Sẵn sàng gắn link YouTube trong lib/content.ts
                  </div>
                )}

                <div className="cw-video-question">
                  <strong>Em sẽ làm gì?</strong>
                  <p>{currentVideo.question}</p>
                  <button
                    type="button"
                    className="cw-video-toggle"
                    onClick={() => setShowGuidance((current) => !current)}
                    aria-expanded={showGuidance}
                  >
                    <Check /> {showGuidance ? "Ẩn gợi ý an toàn" : "Xem gợi ý an toàn"}
                  </button>
                  {showGuidance && (
                    <ul className="cw-video-guidance">
                      {currentVideo.guidance.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <ImageModal
        items={qrModal?.items ?? []}
        activeIndex={qrModal ? qrModal.index : null}
        onClose={() => setQrModal(null)}
        onChangeIndex={(nextIndex) => setQrModal((prev) => (prev ? { ...prev, index: nextIndex } : null))}
      />
    </>
  );
}
