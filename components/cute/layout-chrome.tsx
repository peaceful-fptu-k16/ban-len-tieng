"use client";

import {
  BookHeart,
  BookOpen,
  ChevronRight,
  Cloud,
  ExternalLink,
  HeartHandshake,
  Home,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import NextLink from "next/link";
import { useEffect, useState, type AnchorHTMLAttributes } from "react";
import { ASSETS, DIGITAL_MAILBOX_URL, mascotLines, navigation, type Screen } from "@/lib/content";

type SiteLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const navIcons = {
  home: Home,
  recognize: BookOpen,
  challenge: HeartHandshake,
  voice: Star,
  handbook: BookHeart,
  safety: ShieldCheck,
} as const;

export function Link({ href, ...props }: SiteLinkProps) {
  if (href.startsWith("/")) {
    return <NextLink href={href} {...props} />;
  }
  return <a href={href} {...props} />;
}

export function SquadMascot({
  compact = false,
  listening = false,
  priority = false,
}: {
  compact?: boolean;
  listening?: boolean;
  priority?: boolean;
}) {
  const [line, setLine] = useState(0);
  const [waving, setWaving] = useState(false);

  const talk = () => {
    setLine((current) => (current + 1) % mascotLines.length);
    setWaving(true);
    window.setTimeout(() => setWaving(false), 700);
  };

  return (
    <button
      type="button"
      className={`cw-mascot ${compact ? "cw-mascot--compact" : ""} ${listening ? "cw-mascot--listening" : ""} ${waving ? "is-waving" : ""}`}
      onClick={talk}
      aria-label="Chạm để nghe lời nhắn từ Mây và Sao"
    >
      {!compact && (
        <span className="cw-mascot__bubble">
          {listening ? "Cứ từ từ kể nhé, mình đang lắng nghe." : mascotLines[line]}
        </span>
      )}
      <img
        src={ASSETS.mascot.src}
        alt={ASSETS.mascot.alt}
        width={ASSETS.mascot.width}
        height={ASSETS.mascot.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
      <span className="cw-mascot__spark cw-mascot__spark--a" aria-hidden="true">
        <Sparkles />
      </span>
      <span className="cw-mascot__spark cw-mascot__spark--b" aria-hidden="true">
        <Star />
      </span>
    </button>
  );
}

export function MascotSticker({
  label,
  tone = "lavender",
  pose = "cheer",
}: {
  label: string;
  tone?: "lavender" | "pink" | "mint" | "yellow";
  pose?: "cheer" | "think" | "listen";
}) {
  return (
    <div className={`cw-mascot-sticker cw-mascot-sticker--${tone} cw-mascot-sticker--${pose}`}>
      <img
        src={ASSETS.mascot.src}
        alt="Mây và Sao"
        width={ASSETS.mascot.width}
        height={ASSETS.mascot.height}
        loading="lazy"
      />
      <span>{label}</span>
      <i aria-hidden="true">{pose === "think" ? "?" : pose === "listen" ? "♥" : "★"}</i>
    </div>
  );
}

export function Header({ screen }: { screen: Screen }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="cw-header">
        <div className="cw-shell cw-header__inner">
          <Link className="cw-brand" href="/" aria-label="Về trang chủ">
            <span className="cw-brand__cloud">
              <Cloud />
            </span>
            <span>
              <strong>Bạn ơi, lên tiếng!</strong>
              <small>Biệt đội trường học an toàn</small>
            </span>
          </Link>
          <nav className="cw-nav" aria-label="Điều hướng chính">
            {navigation.slice(1).map((item) => (
              <Link className={screen === item.screen ? "is-active" : ""} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className="cw-help-button"
            href={DIGITAL_MAILBOX_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Mình cần giúp — Mở Hộp thư số"
          >
            <ShieldCheck /> Mình cần giúp
          </a>
          <button
            type="button"
            className="cw-menu-button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Mở menu"
          >
            <Menu />
          </button>
        </div>
      </header>
      {open && (
        <div className="cw-menu" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
          <div className="cw-menu__head">
            <span>Đi đâu tiếp nhỉ?</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Đóng menu">
              <X />
            </button>
          </div>
          <nav>
            {navigation.map((item) => {
              const Icon = navIcons[item.screen];
              return (
                <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
                  <span>
                    <Icon />
                  </span>
                  <b>{item.label}</b>
                  <ChevronRight />
                </Link>
              );
            })}
            <a
              className="cw-menu__mailbox"
              href={DIGITAL_MAILBOX_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <span>
                <Mail />
              </span>
              <b>Mình cần giúp · Hộp thư số</b>
              <ExternalLink />
            </a>
          </nav>
          <SquadMascot compact />
        </div>
      )}
    </>
  );
}

export function BottomNav({ screen }: { screen: Screen }) {
  return (
    <nav className="cw-bottom-nav" aria-label="Điều hướng mobile">
      {navigation.map((item) => {
        const Icon = navIcons[item.screen];
        return (
          <Link className={screen === item.screen ? "is-active" : ""} href={item.href} key={item.href}>
            <Icon />
            <span>{item.short}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function PageHero({
  number,
  label,
  title,
  copy,
  tone = "lavender",
}: {
  number: string;
  label: string;
  title: string;
  copy: string;
  tone?: string;
}) {
  return (
    <section className={`cw-page-hero cw-page-hero--${tone}`}>
      <span className="cw-float-shape cw-float-shape--one" aria-hidden="true" />
      <span className="cw-float-shape cw-float-shape--two" aria-hidden="true" />
      <div className="cw-shell cw-page-hero__inner">
        <div>
          <span className="cw-kicker">
            <b>{number}</b>
            {label}
          </span>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
        <div className="cw-page-hero__mini">
          <SquadMascot compact priority />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="cw-footer">
      <div className="cw-shell cw-footer__grid">
        <div className="cw-brand">
          <span className="cw-brand__cloud">
            <Cloud />
          </span>
          <span>
            <strong>Bạn ơi, lên tiếng!</strong>
            <small>Cùng xây dựng trường học an toàn.</small>
          </span>
        </div>
        <div>
          <strong>Tên chính thức</strong>
          <p>BẠN LÊN TIẾNG TRƯỚC HÀNH VI BẮT NẠT HỌC ĐƯỜNG</p>
        </div>
        <nav>
          {navigation.slice(1).map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="cw-footer__note">
          Mô hình giáo dục “Bạn lên tiếng” — Cùng xây dựng trường học an toàn, thân thiện. Khi cần hỗ trợ, hãy gửi Hộp
          thư số hoặc liên hệ ngay người lớn đáng tin cậy. ·{" "}
          <Link className="cw-footer__admin-link" href="/admin">
            Quản trị bình luận
          </Link>
        </p>
      </div>
    </footer>
  );
}
