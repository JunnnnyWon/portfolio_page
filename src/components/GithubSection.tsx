import { motion } from "motion/react";
import type { ReactNode } from "react";
import {
  currentVenture,
  operatingServices,
  showcaseRepos,
  supportPrograms,
  type ShowcaseRepo,
} from "../data/portfolio";
import { fadeUp, quickTransition, staggerChildren } from "../lib/motion";

type GithubSectionProps = {
  progress: number;
  reducedMotion: boolean;
};

function RepoLinks({ repo }: { repo: ShowcaseRepo }) {
  return (
    <div className="project-row__links">
      {repo.homepage ? (
        <a
          href={repo.homepage}
          target="_blank"
          rel="noopener noreferrer"
          className={`project-row__link ${
            repo.kind === "service" ? "project-row__link--service" : ""
          }`}
          aria-label={`${repo.name} 서비스 열기`}
        >
          <span>{repo.kind === "service" ? "서비스 열기" : "Live"}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
      {repo.repoUrl ? (
        <a
          href={repo.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-row__link project-row__link--muted"
          aria-label={`${repo.name} GitHub 저장소 열기`}
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}

function ProjectRow({
  repo,
  reducedMotion,
  variant,
}: {
  repo: ShowcaseRepo;
  reducedMotion: boolean;
  variant: "service" | "repository";
}) {
  const stack = repo.stack?.filter(
    (item) => item.toLowerCase() !== repo.language?.toLowerCase(),
  );

  return (
    <motion.li
      className={`project-row project-row--${variant}`}
      variants={fadeUp(24)}
      whileHover={reducedMotion ? undefined : { x: 3 }}
      transition={quickTransition}
    >
      <div className="project-row__inner">
        <div className="project-row__body">
          <div className="project-row__eyebrow">
            <span>{repo.context ?? repo.role}</span>
          </div>
          <div className="project-row__title-line">
            <h3>{repo.name}</h3>
            <span className="project-row__arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <p>{repo.description}</p>
          {stack?.length ? (
            <div className="project-row__stack" aria-label="기술 스택">
              {stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ) : null}
        </div>
        <RepoLinks repo={repo} />
      </div>
    </motion.li>
  );
}

function NowSpotlight({ reducedMotion }: { reducedMotion: boolean }) {
  const venture = currentVenture;

  return (
    <motion.article
      className="now-card"
      aria-labelledby="now-card-title"
      variants={fadeUp(28)}
      initial={reducedMotion ? undefined : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="now-card__pattern" aria-hidden="true" />
      <img
        className="now-card__symbol"
        src="/assets/return/symbol-dual.svg"
        alt=""
        aria-hidden="true"
      />

      <div className="now-card__top">
        <p className="now-card__status">
          <span className="now-card__pulse" aria-hidden="true" />
          NOW · 현재 운영 중
        </p>
        <p className="now-card__role">{venture.title}</p>
      </div>

      <div className="now-card__brand">
        <h3 id="now-card-title" className="now-card__title">
          <img
            className="now-card__logo"
            src="/assets/return/logo-reversed.svg"
            alt={venture.name}
          />
        </h3>
        <p className="now-card__tagline">{venture.tagline}</p>
      </div>

      <p className="now-card__desc">{venture.description}</p>

      <dl className="now-card__facts">
        {venture.facts.map((fact) => (
          <div key={fact.label} className="now-card__fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="now-card__actions">
        <a
          className="now-card__cta"
          href={venture.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${venture.name} 사이트 ${venture.domain} 열기`}
        >
          <span className="now-card__cta-label">사이트 바로가기</span>
          <span className="now-card__cta-domain">{venture.domain}</span>
          <span className="now-card__cta-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <a
          className="now-card__sub"
          href={venture.service.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${venture.service.name} 서비스 ${venture.service.domain} 열기`}
        >
          <span>
            {venture.service.name} · {venture.service.domain}
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </motion.article>
  );
}

function ProjectGroup({
  label,
  count,
  children,
  reducedMotion,
}: {
  label: string;
  count: string;
  children: ReactNode;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      className="project-group"
      variants={staggerChildren(0.08, 0.04)}
      initial={reducedMotion ? undefined : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <div className="project-group__heading">
        <span>{label}</span>
        <span>{count}</span>
      </div>
      {children}
    </motion.div>
  );
}

export function GithubSection({
  progress,
  reducedMotion,
}: GithubSectionProps) {
  const reveal = reducedMotion ? undefined : "hidden";

  return (
    <section id="projects" className="scene scene--github">
      <div
        className="projects-stage projects-stage--showcase"
        data-reduced-motion={reducedMotion}
        style={{ ["--projects-progress" as string]: `${progress}` }}
      >
        <motion.div
          className="projects-stage__header"
          variants={staggerChildren(0.08)}
          initial={reveal}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.div className="career-stage__heading" variants={fadeUp(20)}>
            <h2>대표 저장소</h2>
          </motion.div>
          <motion.p variants={fadeUp(20)}>
            지금 대표로 운영 중인 Re:Turn과, 실험을 작동하는 결과물로 옮긴 프로젝트·배포 서비스를 기록합니다.
          </motion.p>
        </motion.div>

        <div className="projects-showcase">
          <div className="repo-showcase">
            <NowSpotlight reducedMotion={reducedMotion} />

            <ProjectGroup
              label="배포 서비스"
              count="3 SERVICES"
              reducedMotion={reducedMotion}
            >
              <motion.ol className="project-list" aria-label="배포 및 운영 중인 서비스 목록">
                {operatingServices.map((repo) => (
                  <ProjectRow
                    key={repo.name}
                    repo={repo}
                    reducedMotion={reducedMotion}
                    variant="service"
                  />
                ))}
              </motion.ol>
            </ProjectGroup>

            <ProjectGroup
              label="대표 저장소"
              count="4 REPOSITORIES"
              reducedMotion={reducedMotion}
            >
              <motion.ol className="project-list" aria-label="대표 GitHub 저장소 목록">
                {showcaseRepos
                  .filter((repo) => repo.kind === "repository")
                  .map((repo) => (
                    <ProjectRow
                      key={repo.name}
                      repo={repo}
                      reducedMotion={reducedMotion}
                      variant="repository"
                    />
                  ))}
              </motion.ol>
            </ProjectGroup>

            <motion.div className="program-strip" variants={fadeUp(18)}>
              <div className="project-group__heading">
                <span>선정 지원사업</span>
                <span>5 PROGRAMS</span>
              </div>
              <div className="program-strip__items">
                {supportPrograms.map((program) => (
                  <span key={program}>{program}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
