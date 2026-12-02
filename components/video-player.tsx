"use client";

import { useEffect, useState } from "react";

import { Video, VideoPlayer as VjsVideoPlayer, VideoSkin } from "@videojs/react/video";

import "@videojs/react/video/skin.css";

/* Mesma linha mobile/desktop usada no resto do site: breakpoint `lg` do Tailwind. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/* Os dois cortes têm orientações diferentes (o de desktop é 1920x1080 e o de
   mobile é 540x960), então a proporção precisa acompanhar a fonte escolhida —
   com um `aspect-ratio` fixo um dos dois apareceria com tarja preta.

   Os dois ficam no Vercel Blob em vez de `public/`: juntos passam de 500 MB, e
   o de desktop sozinho já estoura o limite de 100 MB por arquivo do GitHub. */
const BLOB = "https://rt9eizvmyuu7p84y.public.blob.vercel-storage.com/videos";

const SOURCES = {
  desktop: { src: `${BLOB}/desk.mp4`, aspect: "16 / 9", ratio: 16 / 9 },
  mobile: { src: `${BLOB}/mobol.mp4`, aspect: "9 / 16", ratio: 9 / 16 },
} as const;

type Variant = keyof typeof SOURCES;

/* Quanto da viewport o player pode ocupar antes de ser limitado. */
const MAX_WIDTH_VW = 92;
const MAX_HEIGHT_VH = 85;

export default function VideoPlayer({ poster }: { poster?: string }) {
  /* Fica `null` até o primeiro efeito: `matchMedia` só existe no cliente, e
     assim nenhum dos dois arquivos começa a ser baixado antes de sabermos qual
     dos dois é o certo. */
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    setVariant(window.matchMedia(DESKTOP_QUERY).matches ? "desktop" : "mobile");
  }, []);

  if (!variant) return null;

  const { src, aspect, ratio } = SOURCES[variant];

  return (
    <VjsVideoPlayer poster={poster}>
      <VideoSkin
        style={{
          /* Partindo da largura e deixando a altura sair da proporção, o limite
             de altura precisa ser convertido para largura — senão o corte
             retrato estoura a tela no mobile. */
          width: `min(${MAX_WIDTH_VW}vw, ${(MAX_HEIGHT_VH * ratio).toFixed(2)}vh, 1280px)`,
          aspectRatio: aspect,
          /* Load-bearing: a skin é item de um flex container e o `<video>` que
             ela renderiza é filho em fluxo, então sem declarar `auto` a altura
             vem do layout flex e o `aspect-ratio` é ignorado. */
          height: "auto",
        }}
      >
        {/* Sem autoplay: o modal abre pausado e o usuário dá o play. O
            `preload` traz só o header, o bastante para a skin mostrar a duração. */}
        <Video src={src} playsInline preload="metadata" />
      </VideoSkin>
    </VjsVideoPlayer>
  );
}
