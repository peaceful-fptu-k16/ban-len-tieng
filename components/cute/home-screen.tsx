"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  BookOpen,
  Cloud,
  Heart,
  HeartHandshake,
  Maximize2,
  School,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ASSETS, homeNeeds, homeStories, journeyStations } from "@/lib/content";
import { HomeReviewsStrip } from "./home-reviews-strip";
import { Link, SquadMascot } from "./layout-chrome";

const ImageModal = dynamic(() => import("./image-modal").then((mod) => mod.ImageModal), {
  ssr: false,
});

const needIcons = {
  recognize: BookOpen,
  support: Heart,
  help: HeartHandshake,
} as const;

const stationIcons = {
  recognize: BookOpen,
  challenge: HeartHandshake,
  voice: Star,
  handbook: BookHeart,
  safety: ShieldCheck,
} as const;

export function HomeScreen() {
  const [story, setStory] = useState(0);
  const [bannerZoomOpen, setBannerZoomOpen] = useState(false);

  return (
    <>
      <section className="cw-home-hero">
        <div className="cw-sky-dots" aria-hidden="true" />
        <span className="cw-sticker cw-sticker--kind">Tử tế</span>
        <span className="cw-sticker cw-sticker--brave">Dũng cảm</span>
        <span className="cw-sticker cw-sticker--listen">Lắng nghe</span>
        <div className="cw-shell cw-home-hero__grid">
          <div className="cw-home-hero__copy">
            <span className="cw-kicker">
              <Sparkles /> Chào mừng đến Biệt đội Lên Tiếng
            </span>
            <h1 className="sr-only">Một tiếng nói nhỏ, một thay đổi lớn — Bạn lên tiếng trước hành vi bắt nạt học đường</h1>
            <button
              type="button"
              className="cw-home-banner"
              onClick={() => setBannerZoomOpen(true)}
              aria-label="Phóng to ảnh Bạn lên tiếng trước hành vi bắt nạt học đường"
            >
              <img
                src={ASSETS.homeBanner.src}
                alt={ASSETS.homeBanner.alt}
                width={ASSETS.homeBanner.width}
                height={ASSETS.homeBanner.height}
                decoding="async"
                fetchPriority="high"
              />
              <span className="cw-zoom-pill">
                <Maximize2 /> Xem lớn
              </span>
            </button>
            <p>
              Một hành trình dễ thương giúp chúng mình nhận diện bắt nạt, biết cách giúp bạn và tìm người lớn đáng tin
              cậy khi cần.
            </p>
            <div className="cw-home-hero__actions">
              <Link className="cw-button cw-button--primary" href="#hom-nay">
                Bắt đầu khám phá <ArrowRight />
              </Link>
              <Link className="cw-button cw-button--soft" href="/goc-ho-tro">
                <ShieldCheck /> Đến Góc hỗ trợ
              </Link>
            </div>
          </div>
          <div className="cw-home-hero__visual">
            <div className="cw-blob" aria-hidden="true" />
            <SquadMascot priority />
            <span className="cw-tiny-note">
              <Heart /> Cùng xây dựng
              <br />
              <b>trường học an toàn</b>
            </span>
          </div>
        </div>
      </section>

      <section className="cw-section cw-shell cw-reveal" id="hom-nay">
        <div className="cw-section-title cw-section-title--center">
          <span>Hành trình của bạn</span>
          <h2>Hôm nay, bạn cần điều gì?</h2>
          <p>Không cần biết bắt đầu từ đâu. Chọn điều gần với bạn nhất nhé.</p>
        </div>
        <div className="cw-needs">
          {homeNeeds.map((item) => {
            const Icon = needIcons[item.iconKey];
            return (
              <Link className={`cw-need-card cw-need-card--${item.color}`} href={item.href} key={item.title}>
                <span className="cw-need-card__icon">
                  <Icon />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span className="cw-card-arrow">
                  <ArrowRight />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="cw-journey-section cw-reveal">
        <div className="cw-shell">
          <div className="cw-section-title cw-section-title--center">
            <span>Bản đồ kỹ năng</span>
            <h2>Năm trạm, một hành trình an toàn</h2>
            <p>Mỗi trạm chỉ mất vài phút. Bạn có thể bắt đầu ở bất cứ đâu và quay lại bất cứ lúc nào.</p>
          </div>
          <div className="cw-journey-map">
            {journeyStations.map((station) => {
              const Icon = stationIcons[station.screen as keyof typeof stationIcons];
              return (
                <Link href={station.href} key={station.number}>
                  <span>{station.number}</span>
                  <Icon />
                  <h3>{station.title}</h3>
                  <p>{station.copy}</p>
                </Link>
              );
            })}
          </div>
          <div className="cw-daily-mission">
            <div>
              <Sparkles />
              <span>Nhiệm vụ tử tế hôm nay</span>
            </div>
            <p>
              Hỏi một người bạn: <strong>“Hôm nay bạn ổn không?”</strong> rồi dành một phút để thật sự lắng nghe.
            </p>
            <Link href="/luyen-tap-tinh-huong">
              Bắt đầu luyện tập <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="cw-story-section cw-reveal">
        <div className="cw-shell cw-story-layout">
          <div className="cw-story-intro">
            <span className="cw-kicker">
              <BookHeart /> Câu chuyện nhỏ hôm nay
            </span>
            <h2>
              Đọc một chút.
              <br />
              Nghĩ một chút.
              <br />
              <em>Rồi cùng hành động.</em>
            </h2>
            <div className="cw-story-controls">
              <button
                type="button"
                onClick={() => setStory((story - 1 + homeStories.length) % homeStories.length)}
                aria-label="Câu chuyện trước"
              >
                <ArrowLeft />
              </button>
              <span>
                {story + 1} / {homeStories.length}
              </span>
              <button
                type="button"
                onClick={() => setStory((story + 1) % homeStories.length)}
                aria-label="Câu chuyện tiếp theo"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
          <article className={`cw-comic cw-comic--${homeStories[story].color}`} key={story}>
            <div className="cw-comic__scene">
              <span className="cw-comic__sun" />
              <span className="cw-comic__school">
                <School />
              </span>
              <span className="cw-comic__cloud">
                <Cloud />
              </span>
              <div className="cw-comic__people">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="cw-comic__body">
              <span>{homeStories[story].tag}</span>
              <h3>{homeStories[story].title}</h3>
              <p>{homeStories[story].text}</p>
              <Link href="/luyen-tap-tinh-huong">
                Nếu là bạn thì sao? <ArrowRight />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <HomeReviewsStrip />

      <section className="cw-section cw-shell">
        <div className="cw-promise">
          <div>
            <span className="cw-kicker">
              <Heart /> Lời nhắn từ Biệt đội
            </span>
            <h2>Chuyện của bạn xứng đáng được lắng nghe.</h2>
            <p>Bạn không có lỗi khi ai đó làm bạn tổn thương. Tìm người lớn tin cậy là một hành động dũng cảm.</p>
            <Link className="cw-button cw-button--white" href="/goc-ho-tro">
              Mình muốn tìm người hỗ trợ <ArrowRight />
            </Link>
          </div>
          <SquadMascot compact />
        </div>
      </section>

      <ImageModal
        items={[
          {
            src: ASSETS.homeBanner.src,
            alt: ASSETS.homeBanner.alt,
            title: "Bạn lên tiếng trước hành vi bắt nạt học đường",
            subtitle: "Cùng xây dựng môi trường học đường an toàn, thân thiện!",
            width: ASSETS.homeBanner.width,
            height: ASSETS.homeBanner.height,
          },
        ]}
        activeIndex={bannerZoomOpen ? 0 : null}
        onClose={() => setBannerZoomOpen(false)}
      />
    </>
  );
}
