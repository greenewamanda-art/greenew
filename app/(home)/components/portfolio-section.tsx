import { TextAnimate } from "@/components/magicui/text-animate";

import { portfolioItems } from "../content";
import DecorImage from "./decor-image";
import VideoCard from "./video-card";

const cardClass =
  "flex h-[88px] items-center justify-center border-[2px] border-white px-3 text-center sm:h-[110px] sm:border-[3px] sm:px-4 lg:h-[calc(150*var(--u))]";

/* Só os cards clicáveis ganham resposta ao hover. O `cursor-pointer` existe
   por causa do card de vídeo: ele é um `<button>`, e botão não recebe o cursor
   de mão que o navegador dá de graça para `<a href>`. */
const cardLinkClass = "cursor-pointer transition-colors hover:bg-white/10";

const cardLabelClass =
  "font-avant font-medium text-white text-[18px] sm:text-[22px] lg:text-[calc(25*var(--u))] lg:leading-[calc(46*var(--u))]";

const cardLineClass = "inline lg:block lg:whitespace-normal";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative bg-brand-green-deep px-6 py-14 sm:px-10 lg:h-[calc(950*var(--u))] lg:px-0 lg:py-0">
      <DecorImage
        src="/home/leaf-decor-3.png"
        width={2772}
        height={2689}
        className="right-0 top-[-40px] w-[180px] sm:w-[260px] lg:top-[calc(-232*var(--u))] lg:h-[calc(613*var(--u))] lg:w-[calc(632*var(--u))]"
      />

      <TextAnimate
        as="p"
        animation="fadeIn"
        by="line"
        className="relative z-10 tracking-[21.6px] text-center font-avant text-white text-[32px] sm:text-[48px] lg:absolute lg:inset-x-0 lg:top-[calc(180*var(--u))] lg:text-[calc(72*var(--u))] lg:leading-[calc(116*var(--u))]"
      >
        PORTFÓLIO
      </TextAnimate>

      <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:absolute lg:left-[calc(215*var(--u))] lg:top-[calc(430*var(--u))] lg:mt-0 lg:w-[calc(1490*var(--u))] lg:grid-cols-3 lg:gap-x-[calc(130*var(--u))] lg:gap-y-[calc(90*var(--u))]">
        {portfolioItems.map((item) => {
          const label = (
            <TextAnimate
              as="span"
              animation="fadeIn"
              by="line"
              segmentClassName={cardLineClass}
              className={`${cardLabelClass} tracking-[11.4px]`}
            >
              {item.label}
            </TextAnimate>
          );

          /* VÍDEOS não aponta para um arquivo: abre o player num modal.
             Como passou a ser clicável, ganha o mesmo hover dos PDFs. */
          if (item.video) {
            return (
              <VideoCard key={item.id} className={`${cardClass} ${cardLinkClass}`}>
                {label}
              </VideoCard>
            );
          }

          /* Card sem destino nenhum fica estático, sem área clicável. */
          if (!item.href) {
            return (
              <div key={item.id} className={cardClass}>
                {label}
              </div>
            );
          }

          /* Os PDFs são arquivos estáticos, não rotas: com `next/link` o
             prefetch baixaria vários MB só de o card entrar na viewport. */
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`${cardClass} ${cardLinkClass}`}
            >
              {label}
            </a>
          );
        })}
      </div>
    </section>
  );
}
