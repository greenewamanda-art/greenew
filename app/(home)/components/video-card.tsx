"use client";

import { type ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Dialog } from "@videojs/react";
import dynamic from "next/dynamic";

/* O player e o CSS da skin do Video.js só entram no bundle quando o modal abre:
   não vale pesar a home com eles antes de alguém clicar no card. */
const VideoPlayer = dynamic(() => import("@/components/video-player"), {
  ssr: false,
});

type VideoCardProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Card VÍDEOS do portfólio: abre o vídeo num modal em vez de apontar para um
 * arquivo, como fazem os outros cards. O `Dialog` vem do próprio Video.js — ele
 * é headless e já resolve Escape, armadilha de foco, devolução do foco ao card
 * e `inert` no resto da página.
 */
export default function VideoCard({ className, children }: VideoCardProps) {
  const [open, setOpen] = useState(false);

  /* O Dialog cuida de foco e teclado, mas não trava o scroll do body. */
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* Já renderiza um `<button type="button">` que abre o modal. */}
      <Dialog.Trigger className={className}>{children}</Dialog.Trigger>

      {/* `.design-canvas` declara `container-type: inline-size`, e isso faz dela
          o bloco de contenção de qualquer `position: fixed` descendente. Sem o
          portal o overlay ficaria preso à caixa da seção em vez de cobrir a
          viewport. */}
      {open &&
        createPortal(
          <>
            <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/80" />

            <Dialog.Popup
              /* O backdrop do Video.js é só apresentação (`role="presentation"`),
                 então o clique para fechar fica aqui. A checagem contra o
                 `currentTarget` evita fechar quando o clique foi no player. */
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
              className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            >
              {/* Nome acessível do modal; o design não prevê título visível. */}
              <Dialog.Title className="sr-only">Vídeos</Dialog.Title>

              {/* Mesmo X branco no canto do menu lateral. */}
              <Dialog.Close
                aria-label="Fechar vídeo"
                className="absolute top-4 right-4 z-10 cursor-pointer text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                  width={24}
                  height={24}
                  className="fill-white"
                >
                  <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
                </svg>
              </Dialog.Close>

              <VideoPlayer />
            </Dialog.Popup>
          </>,
          document.body,
        )}
    </Dialog.Root>
  );
}
