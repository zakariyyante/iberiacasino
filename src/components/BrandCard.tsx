"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Star, Users } from "lucide-react";
import { ApiPageBrand } from "@/lib/mockDev";
import { getImageUrl } from "@/lib/api";
import { getStoredGclid } from "@/lib/cookies";
import { cn } from "@/lib/utils";

interface BrandCardProps {
  partner: ApiPageBrand;
  order: number;
  isMobile: boolean;
}

const BrandCard = ({ partner, order, isMobile: isMobileDevice }: BrandCardProps) => {
  const [linkUrl, setLinkUrl] = useState(partner.overrideLink || partner.link);

  useEffect(() => {
    const gclid = getStoredGclid();
    if (gclid) {
      setLinkUrl(`${partner.overrideLink || partner.link}${gclid}`);
    }
  }, [partner.link, partner.overrideLink]);

  const handleCtaClick = () => {
    const trackingData = {
      partner_name: partner.name,
      partner_id: String(partner.id),
      order: String(order),
      is_mobile: String(isMobileDevice),
      has_gclid: String(!!getStoredGclid()),
    };

    if (typeof window !== "undefined" && (window as any).umami) {
      (window as any).umami.track('brand_click', trackingData);
    }

    track('brand_click', trackingData);
  };

  const rating = partner.rating ?? (10 - (order - 1) * 0.1);
  const userCount = Math.max(800, 4244 - (order - 1) * 180).toLocaleString("pt-PT");
  const isFeatured = order <= 3;

  const renderStars = (size = 13) => {
    let stars = 4;
    if (order <= 3) stars = 5;
    else if (order <= 7) stars = 4.5;

    return (
      <div className="flex items-center gap-0.5 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            fill={i < Math.floor(stars) ? "currentColor" : i < stars ? "url(#halfStar)" : "none"}
            className={cn(i < stars ? "text-yellow-400" : "text-white/20")}
          />
        ))}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  const bonusText = partner.isBonusTextOverridden ? partner.overrideBonusText : partner.bonusText;

  return (
    <div className="group relative mb-3 overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#141414] transition-all hover:border-[#3d3d3d] hover:shadow-[0_0_20px_rgba(229,57,53,0.08)]">

      {/* Desktop Layout */}
      <div className="hidden md:flex items-stretch min-h-[110px]">

        {/* Col 1: Logo */}
        <div className="relative flex items-center justify-center w-[200px] flex-shrink-0 bg-[#1c1c1c] border-r border-[#2a2a2a] overflow-hidden">
          {isFeatured && (
            <div className="absolute top-0 left-0 bg-[#e53935] text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 uppercase tracking-wide">
              Escolha em Destaque
            </div>
          )}
          <div className="w-full h-[70px] flex items-center justify-center px-6 mt-3">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain drop-shadow-lg"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
          </div>
        </div>

        {/* Col 2: Score */}
        <div className="flex flex-col justify-center gap-1 px-6 py-4 w-[200px] flex-shrink-0 border-r border-[#2a2a2a]">
          <div className="text-[10px] font-medium text-white/40 uppercase tracking-widest">PONTUAÇÃO GERAL</div>
          <div className="text-4xl font-black text-white leading-none">{rating.toFixed(1)}</div>
          <div className="mt-1">{renderStars(13)}</div>
          <div className="flex items-center gap-1 mt-2 text-[11px] text-white/50">
            <Users size={11} className="flex-shrink-0" />
            <span>Utilizadores Interessados ({userCount})</span>
          </div>
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            className="mt-0.5 text-[11px] text-[#e53935] hover:underline"
          >
            Ver Resumo
          </a>
        </div>

        {/* Col 3: Offer */}
        <div className="flex flex-col justify-center gap-2 px-8 py-4 flex-1 border-r border-[#2a2a2a]">
          <div className="text-[10px] font-medium text-white/40 uppercase tracking-widest">Oferta de Entrada</div>
          <div className="text-2xl font-black text-white leading-tight">{bonusText}</div>
        </div>

        {/* Col 4: CTA */}
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCtaClick}
          className="flex items-center justify-center w-[160px] flex-shrink-0 bg-[#e53935] hover:bg-[#cc2222] transition-colors"
        >
          <span className="text-white font-black text-base uppercase tracking-wide text-center px-4 leading-tight">
            JOGAR<br />AGORA
          </span>
        </a>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden items-stretch min-h-[100px]">

        {/* Left: Logo */}
        <div className="relative flex items-center justify-center w-[130px] flex-shrink-0 bg-[#1c1c1c] border-r border-[#2a2a2a] overflow-hidden">
          {isFeatured && (
            <div className="absolute top-0 left-0 bg-[#e53935] text-white text-[9px] font-bold px-2 py-0.5 rounded-br-md z-10 uppercase leading-tight">
              Destaque
            </div>
          )}
          <div className="w-full h-[52px] flex items-center justify-center px-4 mt-3">
            <img
              src={getImageUrl(partner.logo)}
              alt={partner.name}
              className="h-full w-full object-contain drop-shadow-lg"
              onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
            />
          </div>
        </div>

        {/* Middle: Score + Offer */}
        <div className="flex flex-col justify-center gap-1.5 flex-1 px-4 py-3 border-r border-[#2a2a2a]">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white leading-none">{rating.toFixed(1)}</span>
            {renderStars(10)}
          </div>
          <div className="text-[9px] text-white/40 uppercase tracking-wider">Oferta de Entrada</div>
          <div className="text-sm font-bold text-white leading-snug">{bonusText}</div>
        </div>

        {/* Right: CTA */}
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCtaClick}
          className="flex items-center justify-center w-[90px] flex-shrink-0 bg-[#e53935] hover:bg-[#cc2222] transition-colors"
        >
          <span className="text-white font-black text-xs uppercase tracking-wide text-center px-2 leading-tight">
            VER<br />OFERTA
          </span>
        </a>
      </div>
    </div>
  );
};

export default BrandCard;
