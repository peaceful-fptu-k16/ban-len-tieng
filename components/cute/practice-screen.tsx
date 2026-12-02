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
  RotateCw,
  RotateCcw,
  Sparkles,
  Star,
  Video,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  flipCards,
  quickQuizScenarios,
  videoScenarios,
  waygroundGames,
} from "@/lib/content";
import { copyTextToClipboard } from "@/lib/utils";
import { MascotSticker, PageHero } from "./layout-chrome";
import { VideoPlaylist } from "./video-playlist";

type PracticeModule = "games" | "quiz" | "cards" | "video";
type CardFilter = "all" | "traditional" | "online";

export function PracticeScreen() {
  const [module, setModule] = useState<PracticeModule>("games");

  // Thử xử lý nhanh (5 tình huống tại chỗ)
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  // Bộ 10 thẻ lật tình huống
  const [cardFilter, setCardFilter] = useState<CardFilter>("all");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenIds, setSeenIds] = useState<string[]>([]);

  // Sao chép mã trò chơi
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredCards = flipCards.filter((card) => cardFilter === "all" || card.group === cardFilter);
  const currentCard = filteredCards[cardIndex] ?? filteredCards[0];

  const changeFilter = (nextFilter: CardFilter) => {
    setCardFilter(nextFilter);
    setCardIndex(0);
    setFlipped(false);
  };

  const showCard = (index: number) => {
    setCardIndex(index);
    setFlipped(false);
  };

  const flipCard = () => {
    setFlipped((current) => !current);
    if (currentCard) {
      setSeenIds((items) => (items.includes(currentCard.id) ? items : [...items, currentCard.id]));
    }
  };

  const resetCards = () => {
    setCardFilter("all");
    setCardIndex(0);
    setFlipped(false);
    setSeenIds([]);
  };

  useEffect(() => {
    if (module !== "cards") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && cardIndex > 0) {
        event.preventDefault();
        setCardIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      } else if (event.key === "ArrowRight" && cardIndex < filteredCards.length - 1) {
        event.preventDefault();
        setCardIndex((i) => Math.min(filteredCards.length - 1, i + 1));
        setFlipped(false);
      } else if (event.key === "Escape") {
        setFlipped(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [module, cardIndex, filteredCards.length]);

  const currentQuiz = quickQuizScenarios[quizIndex];
  const chosenIndex = selectedOptions[currentQuiz.id];
  const chosenOption = chosenIndex !== undefined ? currentQuiz.options[chosenIndex] : undefined;
  const completedQuizCount = Object.keys(selectedOptions).length;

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
              <Layers3 /> {flipCards.length} Thẻ lật
            </span>
            <span>
              <Video /> {videoScenarios.length} Video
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
            <small>{flipCards.length} thẻ tình huống</small>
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
            <small>{videoScenarios.length} video tình huống</small>
          </button>
        </div>

        {module === "games" && (
          <div className="cw-practice-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Gamepad2 /> Trò chơi tương tác
              </span>
              <h2>Chọn một thử thách trên Wayground</h2>
              <p>Bấm mở trò chơi trong tab mới hoặc sao chép nhanh mã tham gia để nhập trên Wayground.</p>
            </div>
            <div className="cw-wayground-grid">
              {waygroundGames.map((game) => (
                <article className="cw-wayground-card" key={game.index}>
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

        {module === "cards" && currentCard && (
          <div className="cw-practice-panel cw-flashcard-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Layers3 /> Bộ thẻ lật tình huống ({flipCards.length} tình huống)
              </span>
              <h2>Tự nhận định trước khi lật thẻ đối chiếu</h2>
              <p>Lọc theo nhóm Bắt nạt truyền thống hoặc Bắt nạt trực tuyến, chạm vào thẻ hoặc dùng phím ← / → để học từng tình huống.</p>
            </div>

            <div className="cw-deck">
              <div className="cw-deck__filters" role="group" aria-label="Lọc nhóm tình huống">
                <button
                  type="button"
                  className={`cw-deck__filter ${cardFilter === "all" ? "is-active" : ""}`}
                  onClick={() => changeFilter("all")}
                >
                  Tất cả tình huống ({flipCards.length})
                </button>
                <button
                  type="button"
                  className={`cw-deck__filter cw-deck__filter--blue ${cardFilter === "traditional" ? "is-active" : ""}`}
                  onClick={() => changeFilter("traditional")}
                >
                  Bắt nạt truyền thống · Xanh ({flipCards.filter((c) => c.group === "traditional").length})
                </button>
                <button
                  type="button"
                  className={`cw-deck__filter cw-deck__filter--pink ${cardFilter === "online" ? "is-active" : ""}`}
                  onClick={() => changeFilter("online")}
                >
                  Bắt nạt trực tuyến · Hồng ({flipCards.filter((c) => c.group === "online").length})
                </button>
              </div>

              <div className="cw-deck__meta">
                <span>
                  TÌNH HUỐNG {cardIndex + 1} / {filteredCards.length}
                </span>
                <em>
                  <CheckCircle2 /> Đã lật {seenIds.length}/{flipCards.length} thẻ
                </em>
              </div>

              <div className="cw-flashcard-progress" aria-hidden="true" style={{ marginTop: 0 }}>
                <span style={{ width: `${(seenIds.length / flipCards.length) * 100}%` }} />
              </div>

              <div className="cw-deck__stage">
                <div
                  className={`cw-deck-card cw-deck-card--${currentCard.group} ${flipped ? "is-flipped" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={flipped}
                  aria-label={
                    flipped
                      ? `Đang xem kết quả ${currentCard.name}. Chạm để lật lại tình huống.`
                      : `Đang xem tình huống ${currentCard.name}. Chạm để lật thẻ xem kết quả.`
                  }
                  onClick={flipCard}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      flipCard();
                    }
                  }}
                >
                  <article className="cw-deck-face cw-deck-face--front">
                    <div className="cw-deck-face__inner">
                      <span className="cw-deck-tag">
                        {currentCard.id} · {currentCard.type}
                      </span>
                      <h3>{currentCard.name}</h3>
                      <div className="cw-deck-section">
                        <h4>TÌNH HUỐNG</h4>
                        <p>{currentCard.front}</p>
                      </div>
                      <div className="cw-deck-section">
                        <h4>CÂU HỎI GỢI MỞ</h4>
                        <ol>
                          {currentCard.questions.map((question) => (
                            <li key={question}>{question}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="cw-deck-hint">Hãy tự nhận định trước khi lật thẻ để đối chiếu kết quả.</div>
                    </div>
                  </article>

                  <article className="cw-deck-face cw-deck-face--back">
                    <div className="cw-deck-face__inner">
                      <span className="cw-deck-tag">{currentCard.id} · KẾT QUẢ THAM KHẢO</span>
                      <h3>{currentCard.name}</h3>
                      <div className="cw-deck-section">
                        <h4>KẾT LUẬN</h4>
                        <p>{currentCard.conclusion}</p>
                      </div>
                      <div className="cw-deck-section">
                        <h4>DẤU HIỆU NHẬN DIỆN</h4>
                        <p>{currentCard.signs}</p>
                      </div>
                      <div className="cw-deck-grid">
                        <div className="cw-deck-section">
                          <h4>NGƯỜI BỊ ẢNH HƯỞNG</h4>
                          <p>{currentCard.impact}</p>
                        </div>
                        <div className="cw-deck-section">
                          <h4>VAI TRÒ NGƯỜI CHỨNG KIẾN</h4>
                          <p>{currentCard.witness}</p>
                        </div>
                      </div>
                      <div className="cw-deck-message">“{currentCard.message}”</div>
                    </div>
                  </article>
                </div>
              </div>

              <p className="cw-deck__instruction">Chạm vào thẻ để lật xem kết luận và gợi ý nhận diện</p>

              <div className="cw-deck__actions">
                <button type="button" onClick={() => showCard(cardIndex - 1)} disabled={cardIndex === 0}>
                  <ArrowLeft /> Trước
                </button>
                <button type="button" className="is-primary" onClick={flipCard}>
                  <RotateCw /> Lật thẻ
                </button>
                <button
                  type="button"
                  onClick={() => showCard(cardIndex + 1)}
                  disabled={cardIndex === filteredCards.length - 1}
                >
                  Tiếp <ArrowRight />
                </button>
              </div>

              <div className="cw-deck__dots" role="group" aria-label="Chọn nhanh thẻ tình huống">
                {filteredCards.map((card, index) => (
                  <button
                    type="button"
                    key={card.id}
                    className={`${index === cardIndex ? "is-active" : ""} ${seenIds.includes(card.id) ? "is-seen" : ""}`}
                    onClick={() => showCard(index)}
                    aria-label={`Đến thẻ ${index + 1}: ${card.name}`}
                  />
                ))}
              </div>

              {seenIds.length > 0 && (
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <button type="button" className="cw-flashcard-reset" style={{ marginTop: 0 }} onClick={resetCards}>
                    <RotateCcw /> Xem lại từ đầu
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {module === "video" && (
          <div className="cw-practice-panel" role="tabpanel">
            <div className="cw-panel-heading">
              <span className="cw-kicker">
                <Video /> Video tình huống luyện tập ({videoScenarios.length} tập)
              </span>
              <h2>Quan sát chậm, nghĩ kỹ trước khi chọn</h2>
              <p>Bấm phát từng video để theo dõi tình huống và kiểm tra gợi ý an toàn ngay bên dưới.</p>
            </div>
            <VideoPlaylist videos={videoScenarios} accent="pink" showReflection />
          </div>
        )}
      </section>
    </>
  );
}
