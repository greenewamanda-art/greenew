"use client";

import Image from "next/image";
import Link from "next/link";

/**
 * Menu lateral (mobile/tablet).
 *
 * O layout vem do artboard de 768px do Figma (node 171:299) e é reproduzido em
 * `--u`, o "pixel de design" definido por `.sidebar-canvas` no globals.css. Como
 * a gaveta é mais estreita que o artboard, escrever tudo em `calc(N*var(--u))`
 * mantém as proporções e os espaçamentos idênticos ao design em qualquer
 * largura — os números abaixo são literalmente as medidas do Figma.
 */

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5511985644535&text=Oi!%20Por%20favor,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os.";

const socialLinks = [
  { src: "/home/whats-sidebar.png", alt: "Whatsapp", href: WHATSAPP_URL },
  {
    src: "/home/link-sidebar.png",
    alt: "Linkedin",
    href: "https://www.linkedin.com/company/greenew-group-publicidade/people/?viewAsMember=true",
  },
  {
    src: "/home/insta-sidebar.png",
    alt: "Instagram",
    href: "https://www.instagram.com/greenew_group/",
  },
  {
    src: "/home/you-sidebar.png",
    alt: "Youtube",
    href: "https://www.youtube.com/@greenew-agenciadepublicida2288",
  },
];

const navItems = [
  { label: "agência", href: "/" },
  { label: "o que fazemos", href: "/#oquefazemos" },
  { label: "socioambiental", href: "/#socioambiental" },
  { label: "clientes", href: "/#clientes" },
  { label: "portfólio", href: "/#portfolio" },
  { label: "contato", href: "/#contato" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-51" onClick={onClose} />
      )}

      <div
        id="sidebar"
        className={`sidebar-canvas fixed bg-[#214222] top-0 right-0 h-dvh w-full max-w-[500px] sm:w-[400px] md:w-[500px] z-52 transform transition-transform duration-300 ease-in-out overflow-hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* O design não prevê botão de fechar; ele fica no canto superior
            direito, sobre a área transparente da logo. */}
        <button
          onClick={onClose}
          aria-label="Fechar menu"
          className="absolute top-4 right-4 z-10 cursor-pointer text-2xl font-bold text-white"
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
        </button>

        <div className="h-full overflow-y-auto">
          <div className="relative w-full pb-[calc(121*var(--u))] text-white">
            {/* Logo: direita 62, topo 48. Largura um pouco acima do Figma
                (205 -> 235); ainda sobra folga até o texto do menu. */}
            <Image
              src="/home/logo-sidebar.png"
              alt="Greenew"
              width={300}
              height={316}
              priority
              className="pointer-events-none absolute right-[calc(62*var(--u))] top-[calc(48*var(--u))] h-auto w-[calc(235*var(--u))] select-none"
            />

            {/* Redes sociais: topo 82, esquerda 62, ícones de 55 com 25.3 de gap. */}
            <div className="flex gap-[calc(25.3*var(--u))] pl-[calc(62*var(--u))] pt-[calc(82*var(--u))]">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.alt}
                  className="block size-[calc(55*var(--u))] transition-opacity hover:opacity-70"
                >
                  <Image
                    src={social.src}
                    alt={social.alt}
                    width={56}
                    height={56}
                    className="size-full"
                  />
                </a>
              ))}
            </div>

            {/* Menu: primeira linha em 228, passo de 107 (36 de leading + 71). */}
            <ul className="mt-[calc(90*var(--u))] space-y-[calc(71*var(--u))] px-[calc(62*var(--u))]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block whitespace-nowrap font-normal uppercase leading-[calc(36*var(--u))] tracking-[calc(3.6*var(--u))] text-[calc(36*var(--u))] text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Divisória: topo 936, 644 de largura. */}
            <div className="mx-[calc(62*var(--u))] mt-[calc(138*var(--u))] h-[calc(2*var(--u))] bg-white" />

            <div className="px-[calc(62*var(--u))] pt-[calc(100*var(--u))] uppercase">
              <Link
                href={WHATSAPP_URL} className="block">
                <span className="flex items-center gap-[calc(40.7*var(--u))]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 30 30"
                    fill="none"
                    className="h-[calc(29.4*var(--u))] w-[calc(29.3*var(--u))] shrink-0"
                  >
                    <path
                      d="M14.1605 0.00757859C6.62051 0.257579 0.400513 6.36758 0.0205128 13.8976C-0.119487 16.6176 0.480513 19.1776 1.65051 21.4076L0.0105128 28.7476C-0.0594872 29.0776 0.230513 29.3776 0.570513 29.3076L7.90051 27.6676C10.1105 28.8276 12.6605 29.4276 15.3505 29.2976C22.8705 28.9476 29.0005 22.7676 29.2905 15.2476C29.6205 6.71758 22.6805 -0.262421 14.1605 0.00757859ZM14.6505 26.2776C12.5205 26.2776 10.5205 25.6976 8.80051 24.6976C8.64051 24.6076 8.48051 24.5076 8.33051 24.4076L3.65051 25.6576L4.90051 20.9776C3.72051 19.1576 3.03051 16.9876 3.03051 14.6576C3.03051 8.24758 8.24051 3.03758 14.6505 3.03758C21.0605 3.03758 26.2705 8.24758 26.2705 14.6576C26.2705 21.0676 21.0605 26.2776 14.6505 26.2776Z"
                      fill="white"
                    />
                    <path
                      d="M21.5405 19.778C21.3405 20.078 21.1205 20.368 20.7905 20.708C20.0505 21.448 19.0105 21.828 17.9605 21.718C16.0805 21.528 13.4105 20.488 11.1205 18.198C8.8305 15.908 7.7905 13.238 7.6005 11.358C7.4905 10.308 7.8705 9.278 8.6105 8.528C8.9505 8.188 9.2305 7.978 9.5405 7.768C10.1005 7.388 10.8705 7.638 11.0805 8.278L11.8505 10.588C12.0605 11.218 11.9705 11.618 11.6905 11.888L11.0805 12.508C10.7805 12.808 10.7305 13.288 10.9605 13.648C11.3005 14.178 11.9405 15.028 13.1105 16.208C14.2905 17.388 15.1405 18.018 15.6705 18.358C16.0305 18.588 16.5105 18.538 16.8105 18.238L17.4305 17.628C17.7005 17.358 18.1005 17.258 18.7305 17.468L21.0405 18.238C21.6805 18.448 21.9305 19.218 21.5505 19.778H21.5405Z"
                      fill="white"
                    />
                  </svg>
                  <span className="leading-[calc(50*var(--u))] tracking-[calc(7.5*var(--u))] text-[calc(25*var(--u))]">
                    WhatsApp:
                  </span>
                </span>
                <span className="mt-[calc(4*var(--u))] block leading-[calc(50*var(--u))] tracking-[calc(7.5*var(--u))] text-[calc(25*var(--u))]">
                  +55 11 98564-4535
                </span>
              </Link>

              <Link
                href="mailto:atendimento@greenewgroup.com"
                className="mt-[calc(55*var(--u))] block"
              >
                <span className="flex items-center gap-[calc(37.6*var(--u))]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 37 26"
                    fill="none"
                    className="h-[calc(25.6*var(--u))] w-[calc(36.4*var(--u))] shrink-0"
                  >
                    <path
                      d="M36.36 2.85V22.71C36.12 24.26 34.89 25.55 33.22 25.56H3.14C1.46 25.49 0.2 24.29 0 22.63V2.94C0.2 1.25 1.5 0.04 3.21 0H33.22C34.89 0 36.11 1.3 36.35 2.85H36.36ZM20.38 14.4L32.72 2.13H3.65L15.99 14.4C17.25 15.57 19.13 15.57 20.39 14.4H20.38ZM11.33 12.78L2.13 3.64V21.94L11.33 12.79V12.78ZM34.22 21.92V3.64L25.02 12.79L34.22 21.93V21.92ZM23.52 14.3L21.88 15.91C19.81 17.91 16.55 17.91 14.48 15.91L12.84 14.3L3.65 23.44H32.71L23.52 14.31V14.3Z"
                      fill="white"
                    />
                  </svg>
                  <span className="leading-[calc(50*var(--u))] tracking-[calc(6.6*var(--u))] text-[calc(22*var(--u))]">
                    E-mail:
                  </span>
                </span>
                <span className="mt-[calc(11*var(--u))] block whitespace-nowrap leading-[calc(50*var(--u))] tracking-[calc(7.5*var(--u))] text-[calc(25*var(--u))]">
                  atendimento@greenewgroup.com
                </span>
              </Link>
            </div>

            {/* Caixa "Política de privacidade": topo 1373, 475x108, borda 3. */}
            <Link
              href="/politica-de-privacidade"
              onClick={onClose}
              className="mt-[calc(65*var(--u))] ml-[calc(62*var(--u))] flex h-[calc(108*var(--u))] w-[calc(475*var(--u))] items-center justify-center [border-width:calc(3*var(--u))] border-solid border-white text-center font-normal leading-normal tracking-[calc(6.6*var(--u))] text-[calc(22*var(--u))] text-white"
            >
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
