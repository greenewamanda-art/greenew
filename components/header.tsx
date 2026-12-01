"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

/**
 * Altura do header mobile. Exportada porque o header é `fixed` e não ocupa
 * espaço no fluxo: o espaçador em `content-header.tsx` usa exatamente esta
 * classe para reservar o lugar dele. Mudou a altura aqui, mudou lá junto.
 */
export const MOBILE_HEADER_HEIGHT = "h-[60px] sm:h-[76px]";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full bg-white z-50 ${MOBILE_HEADER_HEIGHT}`}
    >
      <div className="max-w-[1140px] h-full mx-auto px-4 sm:px-6 flex flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/">
            {/* Servido direto, sem passar pelo otimizador do next/image.
                A logo é larga (300x78): o `max-w` em vw faz ela encolher
                sozinha em telas estreitas em vez de empurrar os ícones e o
                botão Menu para fora da linha. */}
            <img
              src="/home/logo-header.png"
              width={300}
              height={78}
              alt="GREENEW group"
              className="h-[48px] w-auto max-w-[42vw] object-contain object-left sm:h-[62px] sm:max-w-none"
            />
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 mr-3 sm:mr-5">
            <a href="https://api.whatsapp.com/send?phone=5511985644535&text=Oi!%20Por%20favor,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os.">
              <Image src="/home/icon-whats-header.svg" alt="Whatsapp" width={32} height={32} />
            </a>
            <a href="https://www.linkedin.com/company/greenew-group-publicidade/people/?viewAsMember=true">
              <Image src="/home/icon-linkedin-header.svg" alt="Linkedim" width={32} height={32} />
            </a>
            <a href="https://www.instagram.com/greenew_group/">
              <Image src="/home/icon-instagram-header.svg" alt="Youtube" width={32} height={32} />
            </a>
          </div>
        <Button
          variant="ghost"
          className="w-fit shrink-0 justify-end text-brand-green-deep flex items-center gap-2 sm:gap-2 hover:bg-transparent cursor-pointer"
          onClick={onMenuClick}
        >
          <svg
            style={{
              width: 32,
              height: 32,
            }}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
          >
            <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" />
          </svg>
          <span className="text-sm sm:text-base">Menu</span>
        </Button>
        </div>
      </div>
    </header>
  );
}
