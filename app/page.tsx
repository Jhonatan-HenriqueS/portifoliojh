"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDollarSign,
  Layers3,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";

type ThemeMode = "dark" | "light";

type Project = {
  slug: string;
  name: string;
  type: string;
  description: string;
  explanation: string;
  src: string;
  width: number;
  height: number;
  shape: "phone" | "wide";
  accent: string;
  tags: string[];
};

const CONTACT_EMAIL = "jhonatanalvorada1@gmail.com";

const projects: Project[] = [
  {
    slug: "pit-stop",
    name: "Pit-stop Delivery",
    type: "App/cardápio digital",
    description:
      "Interface mobile para restaurante, com categorias, produtos, preços e navegação direta para facilitar pedidos.",
    explanation:
      "Interface mobile para restaurante, com categorias, produtos, preços e navegação direta para facilitar pedidos.",
    src: "/projects/pit-stop.png",
    width: 390,
    height: 783,
    shape: "phone",
    accent: "#ffb000",
    tags: ["Mobile App", "Delivery", "Restaurante", "UX/UI"],
  },
  {
    slug: "dashboard-financeiro",
    name: "Dashboard Financeiro",
    type: "Sistema administrativo",
    description:
      "Controle visual de saldo, categorias e gastos em uma interface clara, moderna e fácil de usar.",
    explanation:
      "Painel financeiro com saldo, categorias e controle visual para organizar decisões com clareza.",
    src: "/projects/dashboard-financeiro.png",
    width: 1522,
    height: 784,
    shape: "wide",
    accent: "#ff8a1f",
    tags: ["Dashboard", "Financas", "Admin"],
  },
  {
    slug: "lumen-tasks",
    name: "Lumen Tasks",
    type: "Sistema de produtividade",
    description:
      "Dashboard dark para organização de tarefas, rotina, categorias e acompanhamento de produtividade.",
    explanation:
      "Dashboard dark para rotina, tarefas, categorias e acompanhamento de entregas, com experiência visual moderna.",
    src: "/projects/lumen-tasks.png",
    width: 1514,
    height: 784,
    shape: "wide",
    accent: "#18d69a",
    tags: ["SaaS", "Rotina", "Produtividade"],
  },
  {
    slug: "eseo-tecnologia",
    name: "ESEO Tecnologia",
    type: "Landing page institucional",
    description:
      "Página profissional para empresa de segurança e rastreamento, com copy direta, CTA para WhatsApp e apresentação clara dos serviços.",
    explanation:
      "Página profissional para empresa de segurança e rastreamento, com copy direta, CTA para WhatsApp e apresentação clara dos serviços.",
    src: "/projects/eseo-tecnologia.png",
    width: 1512,
    height: 787,
    shape: "wide",
    accent: "#2f58db",
    tags: ["Landing Page", "Conversao", "Institucional"],
  },
  {
    slug: "jhovy-restaurantes",
    name: "Jhovy Restaurantes",
    type: "Landing page / sistema para restaurantes",
    description:
      "Solução visual voltada para restaurantes que querem organizar pedidos, vender mais e reduzir dependência de processos manuais.",
    explanation:
      "Solução visual voltada para restaurantes que querem organizar pedidos, vender mais e reduzir dependência de processos manuais.",
    src: "/projects/jhovy-restaurantes.png",
    width: 1512,
    height: 786,
    shape: "wide",
    accent: "#20c96b",
    tags: ["Restaurantes", "Vendas", "Automação"],
  },
];

const orbitCards = [
  {
    project: projects[0],
    style: {
      "--card-left": "6%",
      "--card-top": "18%",
      "--card-width": "230px",
      "--card-rotate": "-8deg",
      "--card-scale": "0.92",
      "--depth": "1.15",
      "--float-delay": "0s",
    },
  },
  {
    project: projects[1],
    style: {
      "--card-left": "65%",
      "--card-top": "13%",
      "--card-width": "410px",
      "--card-rotate": "7deg",
      "--card-scale": "0.82",
      "--depth": "0.9",
      "--float-delay": "0.5s",
    },
  },
  {
    project: projects[2],
    style: {
      "--card-left": "70%",
      "--card-top": "58%",
      "--card-width": "460px",
      "--card-rotate": "-5deg",
      "--card-scale": "0.86",
      "--depth": "1.3",
      "--float-delay": "1.1s",
    },
  },
  {
    project: projects[3],
    style: {
      "--card-left": "-4%",
      "--card-top": "62%",
      "--card-width": "440px",
      "--card-rotate": "6deg",
      "--card-scale": "0.78",
      "--depth": "0.75",
      "--float-delay": "1.6s",
    },
  },
  {
    project: projects[4],
    style: {
      "--card-left": "43%",
      "--card-top": "72%",
      "--card-width": "430px",
      "--card-rotate": "3deg",
      "--card-scale": "0.72",
      "--depth": "1",
      "--float-delay": "2s",
    },
  },
];

const projectHighlights = [
  {
    icon: CircleDollarSign,
    title: "Dashboard financeiro",
    description:
      "Controle visual de saldo, categorias e gastos em uma interface clara, moderna e fácil de usar.",
  },
  {
    icon: BadgeCheck,
    title: "Rotinas e tarefas",
    description:
      "Sistema dark para organização de tarefas, rotina, categorias e acompanhamento de produtividade.",
  },
  {
    icon: Layers3,
    title: "Landing pages profissionais",
    description:
      "Páginas criadas para apresentar negócios com autoridade, clareza e foco em conversão.",
  },
];

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [showVeil, setShowVeil] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let value = 0;
    const timer = window.setInterval(() => {
      value += value < 55 ? 7 : value < 82 ? 4 : 2;

      if (value >= 100) {
        value = 100;
        window.clearInterval(timer);
        window.setTimeout(() => setIsLoaded(true), 520);
      }

      setProgress(value);
    }, 70);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const root = rootRef.current;

    if (!root || reducedMotion) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
    };

    window.addEventListener("mousemove", handleMove);

    return () => window.removeEventListener("mousemove", handleMove);
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;

    if (!root || !isLoaded || reducedMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const isCompact = window.matchMedia("(max-width: 760px)").matches;
      const orbit = gsap.utils.toArray<HTMLElement>(".orbital-card");

      gsap.from(orbit, {
        scale: 0.72,
        y: 90,
        rotate: -10,
        duration: 1.4,
        stagger: 0.12,
        ease: "power3.out",
      });

      const orbitTargets = isCompact
        ? [
          { x: -56, y: 92, scale: 1.08, rotate: -1, opacity: 0.82 },
          { x: -82, y: 132, scale: 0.92, rotate: 2, opacity: 0.56 },
          { x: 84, y: 78, scale: 1.02, rotate: 2, opacity: 0.72 },
          { x: 68, y: -52, scale: 0.9, rotate: -2, opacity: 0.5 },
          { x: -96, y: -68, scale: 0.94, rotate: 2, opacity: 0.62 },
        ]
        : [
          { x: -190, y: 170, scale: 1.12, rotate: -1, opacity: 0.9 },
          { x: 30, y: 210, scale: 1.02, rotate: 1, opacity: 0.78 },
          { x: 180, y: -70, scale: 1.08, rotate: 3, opacity: 0.86 },
          { x: 260, y: -130, scale: 0.95, rotate: -2, opacity: 0.62 },
          { x: -260, y: -160, scale: 0.98, rotate: 2, opacity: 0.7 },
        ];

      const heroTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-stage",
          start: "top top",
          end: isCompact ? "+=105%" : "+=125%",
          scrub: 1,
          pin: true,
        },
      });

      heroTimeline
        .to(
          ".hero-title",
          {
            scale: isCompact ? 0.84 : 0.72,
            y: isCompact ? -52 : -80,
            opacity: 0.12,
            ease: "none",
          },
          0,
        )
        .to(
          ".hero-stage .hero-subtitle, .hero-stage .hero-copy, .hero-stage .hero-actions, .hero-stage .hero-microcopy, .hero-stage .scroll-cue",
          {
            y: isCompact ? -34 : -52,
            opacity: 0,
            filter: "blur(14px)",
            ease: "none",
          },
          0,
        );

      orbit.forEach((card, index) => {
        heroTimeline.to(
          card,
          {
            x: orbitTargets[index]?.x ?? 0,
            y: orbitTargets[index]?.y ?? 0,
            scale: orbitTargets[index]?.scale ?? 1,
            rotate: orbitTargets[index]?.rotate ?? 0,
            opacity: orbitTargets[index]?.opacity ?? 0.8,
            filter: "blur(0px)",
            ease: "none",
          },
          0,
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 56, autoAlpha: 0, filter: "blur(14px)" },
          {
            y: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".focus-visual").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 120, scale: 0.86, autoAlpha: 0, rotate: -3 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 78%",
            },
          },
        );
      });

      const trajectoryTrack = root.querySelector<HTMLElement>(
        ".trajectory-track",
      );

      if (trajectoryTrack) {
        const getDistance = () =>
          Math.max(
            0,
            trajectoryTrack.scrollWidth -
              window.innerWidth +
              (isCompact ? 32 : 96),
          );

        gsap.to(trajectoryTrack, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".trajectory-motion",
            start: "top top",
            end: () => `+=${getDistance() + (isCompact ? 420 : 720)}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap.from(".detail-card", {
        y: 52,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".details-grid",
          start: "top 78%",
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [isLoaded, reducedMotion]);

  const mailHref = useMemo(() => `mailto:${CONTACT_EMAIL}`, []);

  const handleThemeToggle = () => {
    setShowVeil(true);
    setTheme((current) => (current === "dark" ? "light" : "dark"));
    window.setTimeout(() => setShowVeil(false), 760);
  };

  return (
    <main
      ref={rootRef}
      className={`portfolio-page theme-${theme}`}
      style={
        {
          "--mx": "0",
          "--my": "0",
        } as CSSProperties
      }
    >
      <AnimatePresence>
        {!isLoaded ? <Preloader progress={progress} /> : null}
      </AnimatePresence>

      <CustomCursor />
      <FloatingHeader mailHref={mailHref} />
      <ThemeToggle theme={theme} onToggle={handleThemeToggle} />
      {showVeil ? <div className="theme-veil" /> : null}

      <section className="hero-stage" id="inicio">
        <div className="cosmic-noise" />
        <div className="hero-orbit" aria-hidden="true">
          {orbitCards.map(({ project, style }) => (
            <figure
              className={`orbital-card orbital-card-${project.slug}`}
              data-cursor="image"
              key={project.slug}
              style={style as CSSProperties}
            >
              <Image
                src={project.src}
                alt=""
                width={project.width}
                height={project.height}
                loading="eager"
                preload={project.slug === "pit-stop"}
                sizes="(max-width: 768px) 210px, 460px"
              />
              <span>{project.name}</span>
            </figure>
          ))}
        </div>

        <div className="hero-center">
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Projetos reais • Interfaces modernas • Sistemas funcionais
          </motion.p>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 32, filter: "blur(16px)" }}
            animate={
              isLoaded
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : undefined
            }
            transition={{ duration: 1.1, delay: 0.35, ease: "easeOut" }}
          >
            Jhonatan
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 24 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 0.65 }}
          >
            desenvolvedor full-stack
          </motion.p>
          <motion.p
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 0.8 }}
          >
            Crio interfaces, sistemas e experiências digitais com estética
            premium, performance e estratégia.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.75, delay: 1 }}
          >
            <PrimaryLink href="#projetos">Conheça meus projetos</PrimaryLink>
            <SecondaryLink href={mailHref}>Falar comigo</SecondaryLink>
          </motion.div>
          <motion.p
            className="hero-microcopy"
            initial={{ opacity: 0 }}
            animate={isLoaded ? { opacity: 1 } : undefined}
            transition={{ duration: 0.75, delay: 1.15 }}
          >
            Projetos reais • Interfaces modernas • Sistemas funcionais
          </motion.p>
        </div>

        <a className="scroll-cue" href="#projetos" data-cursor="button">
          <ArrowDown size={16} />
          Scroll
        </a>
      </section>

      <section className="projects-intro section-panel" id="projetos">
        <div className="section-copy reveal">
          <p className="eyebrow">Projetos</p>
          <h2>Conheça meus projetos</h2>
          <p>
            Aqui terá os melhores projetos desenvolvidos por mim, reunindo
            sistemas, landing pages, dashboards e aplicativos criados com foco
            em experiência, performance e conversão.
          </p>
          <PrimaryLink href="#trajetoria">Explorar trajetória</PrimaryLink>
        </div>

        <div className="scatter-gallery" aria-label="Galeria inicial">
          {projects.map((project, index) => (
            <ProjectFrame
              className={`scatter-card scatter-card-${index + 1}`}
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </section>

      <section className="focus-section delivery-focus" id="delivery">
        <BackgroundThumbs omit="pit-stop" />
        <div className="focus-grid">
          <ProjectFrame
            className="focus-visual focus-phone"
            priority
            project={projects[0]}
          />

          <div className="focus-copy reveal">
            <p className="eyebrow">Mobile App</p>
            <h2>App de delivery com experiência mobile</h2>
            <p>
              Um cardápio digital moderno, pensado para restaurantes que
              precisam vender com mais clareza, velocidade e organização.
            </p>
            <p>
              A interface apresenta produtos, categorias, preços, taxa de
              entrega e uma navegação simples para transformar visitantes em
              pedidos.
            </p>
            <strong>
              Design limpo, navegação intuitiva e foco total na decisão de
              compra.
            </strong>
            <TagList tags={projects[0].tags} />
          </div>
        </div>
      </section>

      <section className="trajectory-section" id="trajetoria">
        <div className="trajectory-heading reveal">
          <p className="eyebrow">Trajetória</p>
          <h2>Aqui você encontra toda minha trajetória</h2>
          <p className="trajectory-owner">
            Todos desenvolvidos por mim (Jhonatan).
          </p>
          <p>
            Cada projeto representa uma etapa da minha evolução como
            desenvolvedor full-stack: interfaces, dashboards, sistemas de
            rotina, páginas institucionais e soluções para negócios reais.
          </p>
        </div>

        <div className="trajectory-motion">
          <div className="trajectory-track">
            {[...projects, ...projects.slice(1, 4)].map((project, index) => (
              <ProjectFrame
                className={`trajectory-card ${
                  project.shape === "phone" ? "trajectory-phone" : ""
                }`}
                key={`${project.slug}-${index}`}
                project={project}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="focus-section restaurant-focus" id="sistemas">
        <div className="focus-grid focus-grid-reverse">
          <div className="focus-copy reveal">
            <p className="eyebrow">Restaurantes</p>
            <h2>Tudo em um só lugar na palma de sua mão</h2>
            <p>
              Um sistema pensado para restaurantes centralizarem pedidos,
              produtos, categorias e vendas em uma experiência simples,
              organizada e eficiente.
            </p>
            <p>
              A proposta é reduzir desorganização, melhorar o atendimento e
              entregar ao cliente uma jornada mais fluida desde a escolha do
              produto até o pedido final.
            </p>
            <ul className="feature-list">
              {[
                "Cardápio digital organizado",
                "Produtos separados por categoria",
                "Interface rápida para pedidos",
                "Experiência pensada para conversão",
                "Visual moderno e profissional",
              ].map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
            <PrimaryLink href={mailHref}>Quero um sistema assim</PrimaryLink>
          </div>

          <ProjectFrame
            className="focus-visual restaurant-visual"
            priority
            project={projects[4]}
          />
        </div>
      </section>

      <section className="systems-section section-panel">
        <div className="section-copy reveal">
          <p className="eyebrow">Sistemas</p>
          <h2>Sistemas que organizam decisões</h2>
          <p>
            Dashboards financeiros, painéis administrativos e interfaces
            internas criadas para transformar dados em clareza.
          </p>
        </div>

        <div className="systems-grid">
          {projectHighlights.map(({ icon: Icon, title, description }) => (
            <motion.article
              className="system-card reveal"
              data-cursor="button"
              key={title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <span className="system-icon">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="details-section">
        <div className="details-heading reveal">
          <p className="eyebrow">Projetos em detalhe</p>
          <h2>Do visual ao produto funcional</h2>
        </div>

        <div className="details-grid">
          {projects.map((project) => (
            <article
              className="detail-card"
              data-cursor="button"
              key={project.slug}
              style={{ "--accent": project.accent } as CSSProperties}
            >
              <div className="detail-image">
                <Image
                  src={project.src}
                  alt={project.name}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 768px) 86vw, 280px"
                />
              </div>
              <p>{project.type}</p>
              <h3>{project.name}</h3>
              <span>{project.explanation}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="value-section section-panel">
        <div className="value-card reveal">
          <p className="eyebrow">Valor</p>
          <h2>Mais do que telas bonitas</h2>
          <p>
            Cada projeto é pensado para unir design, tecnologia e objetivo
            comercial. A ideia não é apenas criar algo visualmente agradável,
            mas construir experiências que funcionam, comunicam valor e geram
            ação.
          </p>
          <ul className="feature-list feature-list-columns">
            {[
              "Interfaces com estética premium",
              "Experiência de usuário clara",
              "Estrutura pensada para conversão",
              "Código organizado e escalável",
              "Layout responsivo para qualquer dispositivo",
            ].map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="final-gallery" aria-label="Galeria final">
        <div className="final-gallery-copy reveal">
          <p className="eyebrow">Arquivo visual</p>
          <h2>Uma trajetória reunida em produtos reais</h2>
        </div>
        <div className="final-mural">
          {projects.map((project, index) => (
            <ProjectFrame
              className={`final-card final-card-${index + 1}`}
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </section>

      <section className="cta-section" id="contato">
        <div className="asteroid asteroid-1" />
        <div className="asteroid asteroid-2" />
        <div className="asteroid asteroid-3" />

        <div className="cta-content reveal">
          <p className="eyebrow">Contato</p>
          <h2>Vamos construir seu próximo projeto?</h2>
          <p>
            Se você quer um site, sistema ou landing page com aparência
            profissional, animações premium e estrutura pensada para gerar
            resultado, este é o próximo passo.
          </p>
          <div className="hero-actions">
            <PrimaryLink href={mailHref}>Falar com Jhonatan</PrimaryLink>
            <SecondaryLink href="#trajetoria">Ver trajetória</SecondaryLink>
          </div>
          <span className="cta-microcopy">
            Resposta rápida • Projeto sob medida • Experiência profissional
          </span>
        </div>

        <footer className="site-footer">
          <p>
            Jhonatan é o desenvolvedor full-stack para quem busca interfaces
            modernas, sistemas funcionais e experiências digitais com
            acabamento profissional.
          </p>
          <nav aria-label="Links do rodapé">
            <a href="#projetos">Projetos</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
            <a href="#contato">GitHub</a>
            <a href="#contato">Instagram</a>
            <a href="#contato">WhatsApp</a>
          </nav>
        </footer>
      </section>
    </main>
  );
}

function Preloader({ progress }: { progress: number }) {
  return (
    <motion.div
      className="preloader"
      exit={{ opacity: 0, filter: "blur(18px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <div className="preloader-texture" />
      <motion.div
        className="preloader-logo"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Jhonatan
      </motion.div>
      <div className="preloader-progress">
        <span>{Math.round(progress)}%</span>
        <div>
          <motion.i
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.15, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function FloatingHeader({ mailHref }: { mailHref: string }) {
  return (
    <motion.header
      className="floating-header"
      initial={{ opacity: 0, y: -24, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: 0.9 }}
    >
      <a className="header-mark" href="#inicio" data-cursor="button">
        <Sparkles size={16} />
        JH
      </a>
      <nav aria-label="Navegação principal">
        <a href="#projetos" data-cursor="button">
          Projetos
        </a>
        <a href="#trajetoria" data-cursor="button">
          Trajetória
        </a>
        <a href="#sistemas" data-cursor="button">
          Sistemas
        </a>
        <a href="#contato" data-cursor="button">
          Contato
        </a>
      </nav>
      <a className="header-cta" href={mailHref} data-cursor="button">
        Falar comigo
      </a>
    </motion.header>
  );
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: ThemeMode;
  onToggle: () => void;
}) {
  return (
    <button
      aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
      className="theme-toggle"
      data-cursor="button"
      onClick={onToggle}
      type="button"
    >
      <span className={theme === "dark" ? "active" : ""}>
        <Moon size={14} />
        Dark
      </span>
      <span className={theme === "light" ? "active" : ""}>
        <Sun size={14} />
        Light
      </span>
      <i className="theme-toggle-thumb" />
    </button>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let scale = 1;
    let targetScale = 1;
    let animationFrame = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      scale += (targetScale - scale) * 0.22;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-visible");
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      targetScale = target?.closest("[data-cursor]") ? 2.5 : 1;

      if (target?.closest('[data-cursor="image"]')) {
        targetScale = 3.2;
      }
    };

    const handleDown = () => {
      targetScale = 1.35;
      cursor.classList.add("is-clicking");
    };

    const handleUp = () => {
      cursor.classList.remove("is-clicking");
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  return <div className="custom-cursor" ref={cursorRef} />;
}

function PrimaryLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <motion.a
      className="btn btn-primary"
      data-cursor="button"
      href={href}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
      <ArrowRight size={17} />
    </motion.a>
  );
}

function SecondaryLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <motion.a
      className="btn btn-secondary"
      data-cursor="button"
      href={href}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

function ProjectFrame({
  className = "",
  priority = false,
  project,
}: {
  className?: string;
  priority?: boolean;
  project: Project;
}) {
  return (
    <motion.figure
      className={`project-frame project-frame-${project.shape} ${className}`}
      data-cursor="image"
      style={{ "--accent": project.accent } as CSSProperties}
      whileHover={{ y: -8, scale: 1.025 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
    >
      <Image
        alt={`${project.name} - ${project.type}`}
        height={project.height}
        loading={priority ? "eager" : "lazy"}
        preload={priority}
        sizes={
          project.shape === "phone"
            ? "(max-width: 768px) 78vw, 330px"
            : "(max-width: 768px) 90vw, 760px"
        }
        src={project.src}
        width={project.width}
      />
      <figcaption>
        <span>{project.name}</span>
        <small>{project.type}</small>
      </figcaption>
    </motion.figure>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="tag-list">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function BackgroundThumbs({ omit }: { omit: string }) {
  return (
    <div className="background-thumbs" aria-hidden="true">
      {projects
        .filter((project) => project.slug !== omit)
        .map((project, index) => (
          <Image
            alt=""
            className={`background-thumb background-thumb-${index + 1}`}
            height={project.height}
            key={project.slug}
            src={project.src}
            width={project.width}
          />
        ))}
    </div>
  );
}
