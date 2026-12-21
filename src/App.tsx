import { useState } from "react";
import battleBotSideView from "./assets/battlebot/side-view-bright.jpg";
import battleBotAssembly from "./assets/battlebot/cad-assembly.png";
import battleBotFlipperLowered from "./assets/battlebot/cad-flipper-lowered.png";
import battleBotFlipperRaised from "./assets/battlebot/cad-flipper-raised.png";
import battleBotPrototype from "./assets/battlebot/report-prototype.jpg";
import battleBotControls from "./assets/battlebot/report-controls.png";
import battleBotFlipperTest from "./assets/battlebot/early-flipper-test.mp4";
import battleBotFlipperPoster from "./assets/battlebot/early-flipper-test.jpg";

type ImageDetails = {
  alt: string;
  caption: string;
};

type ProjectPhoto = ImageDetails & ({ file: string } | { src: string });

type ProjectVideo = { src: string; poster: string; title: string; caption: string };
type ProcessEntry = { summary: string; photo?: ProjectPhoto; video?: ProjectVideo };

const battleBotStory = {
  overview:
    "BattleBot was our midterm team project for ME 444: Toy Design. Working within the project’s time and material limits, we set ourselves one goal: build a bot that wasn’t boring. We built a snail-cam flipper driven by a worm-gear motor that could flip opponents weighing up to 5 lb, the class weight limit. High-traction TPU wheels helped the bot grip the arena floor.",
  hero: {
    src: battleBotSideView,
    alt: "Side view of the orange and black BattleBot with its yellow flipper arm",
    caption: "The finished BattleBot · Side profile",
  },
  gallery: [
    {
      file: "workbench",
      alt: "The BattleBot’s open chassis on a workbench, with its wheels, electronics, and raised flipper visible",
      caption: "On the bench · Inside the chassis",
    },
    {
      file: "finals",
      alt: "The orange BattleBot and other robots in the competition arena, with spectators around the perimeter",
      caption: "Competition finals · Arena view",
    },
    {
      file: "team",
      alt: "Four team members posing together with their BattleBot",
      caption: "The ME 444 team · With the finished bot",
    },
  ],
  design: [
    {
      src: battleBotAssembly,
      alt: "Exploded CAD view of the BattleBot with numbered callouts and a parts list",
      caption: "Exploded assembly and parts list",
    },
    {
      src: battleBotFlipperLowered,
      alt: "Side-view CAD render with the yellow flipper tip lowered to the floor",
      caption: "Flipper lowered",
    },
    {
      src: battleBotFlipperRaised,
      alt: "Side-view CAD render with the yellow flipper tip raised above the chassis",
      caption: "Flipper raised",
    },
  ],
  process: {
    "01": {
      summary: "We compared passive wedges, pushers, motor-driven lifters, and flippers. The flipper stood out: it could store energy from a small motor and release it quickly, and it gave KROW-37 a way to right itself if overturned. The entire robot had to fit within a 10 × 10 × 10 in envelope, weigh no more than 5 lb, and run on the supplied battery.",
    },
    "02": {
      summary: "We paired the spring-loaded flipper with a low wedge and two independently driven rear wheels. The wedge kept the front close to the floor, while the TPU wheels gave us grip on vinyl. The self-locking worm gear let the flipper stay loaded without the motor continuously drawing power.",
    },
    "03": {
      summary: "We printed the custom parts in PETG so we could revise and reprint them between tests. The chassis and flipper base were printed as a single piece, eliminating a bolted joint. Early versions had multiple spring mounting points so we could test different positions without reprinting the main parts.",
      photo: {
        src: battleBotPrototype,
        alt: "Completed orange and black KROW-37 prototype on a workbench",
        caption: "Completed KROW-37 prototype · Report figure 8",
      },
    },
    "04": {
      summary: "The printed cam drive shaft repeatedly broke during testing. At the first competition, a different failure showed up: a loose wire briefly cut control to the right wheel. The match exposed a reliability problem that bench tests hadn’t caught.",
      video: {
        src: battleBotFlipperTest,
        poster: battleBotFlipperPoster,
        title: "Early flipper bench test",
        caption: "A standalone flipper prototype tips the orange chassis onto its side during a tabletop test. Silent clip.",
      },
    },
    "05": {
      summary: "We replaced the printed cam drive shaft with a steel D-shaft and removed the extra spring mounting positions once testing showed that the chassis was stable without fine-tuning the spring angle. We also secured the loose drive wire before the final. That was a match-day fix, not a permanent wiring redesign.",
    },
    "06": {
      summary: "We could steer while operating the flipper, and one battery charge lasted both rounds. The wider chassis helped with stability but made the bot less maneuverable than we wanted. For another iteration, we’d move the breadboard wiring to soldered perfboard and revisit the chassis width without giving up that stability.",
      photo: {
        src: battleBotControls,
        alt: "RemoteXY interface showing the drive joystick, a manual slider, and Prime and Flip buttons",
        caption: "RemoteXY driver controls · Report figure 7",
      },
    },
  } satisfies Record<string, ProcessEntry> as Record<string, ProcessEntry>,
  outcome: "KROW-37 won both competition rounds without taking damage from other robots. At 2.9 lb, it was comfortably below the 5 lb limit. We didn’t test how it would hold up against arena traps, so trap resistance remained unverified.",
  metrics: [
    ["Competition rounds won", "2 of 2"],
    ["Finished weight", "2.9 lb"],
  ],
};

const projects = [
  {
    slug: "battlebot",
    number: "01",
    title: "BattleBot",
    type: "ME 444 · Toy Design · Team Project",
    note: "A team-built flipper bot with high-traction TPU wheels, made for our ME 444 midterm.",
    color: "bg-[#ff6b4a]",
    course: "ME 444 — Toy Design",
    story: battleBotStory,
  },
  {
    slug: "rocky-walking-toy",
    number: "02",
    title: "Rocky PHM Walking Toy",
    type: "ME 444 · Toy Design · Team Project",
    note: "Concept sketches, mechanism development, and final prototype coming soon.",
    color: "bg-[#f2c94c]",
    course: "ME 444 — Toy Design",
  },
  {
    slug: "lemontron-printer",
    number: "03",
    title: "Lemontron Printer Build",
    type: "3D Printing · Machine Build",
    note: "Build process, hardware choices, and test prints coming soon.",
    color: "bg-[#82c8a0]",
    course: null,
  },
  {
    slug: "macropad",
    number: "04",
    title: "Macropad",
    type: "Electronics · Product Design",
    note: "PCB, enclosure, firmware, and final assembly coming soon.",
    color: "bg-[#8aa7ff]",
    course: null,
  },
];

const experience = [
  ["2026", "Systems Engineering Intern", "Bosch · Yokohama, Japan"],
  ["2025", "Systems Engineering Co-Op", "Cummins · Columbus, IN"],
  ["2025—NOW", "Student Worker", "Purdue ME Rapid Prototyping Lab"],
];

const credentials = [
  {
    id: "bf139530-6807-420e-956b-7292b8e4f70d",
    title: "PTC Certified: Creo Product Proficiency",
    issuer: "PTC",
    artwork: "creo-proficiency",
  },
  {
    id: "c8225bf9-9b43-4a83-9777-7b2108ca73e7",
    title: "PTC Creo Qualified Role: Design Engineer I",
    issuer: "PTC",
    artwork: "creo-role",
  },
  {
    id: "786e2775-76c7-473e-b5fe-1aa03ed1c03d",
    title: "Microsoft Excel 2021 Introductory",
    issuer: "Pearson Higher Education",
    artwork: "excel",
  },
  {
    id: "b4e3150b-0089-4d1e-b55e-b1646abf1127",
    title: "Microsoft Word 2021 Introductory",
    issuer: "Pearson Higher Education",
    artwork: "word",
  },
];

function CredentialCard({ credential }: { credential: (typeof credentials)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <a
      className="group flex items-center gap-3 rounded-xl border-2 border-ink bg-white p-3 hover:bg-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt sm:gap-4"
      href={`https://www.credly.com/badges/${credential.id}/public_url`}
    >
      {imageFailed ? (
        <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-lg bg-paper">
          <svg className="size-7 text-cobalt" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="9" r="5" />
            <path d="m9 13-2 7 5-2 5 2-2-7m-5-4 1.5 1.5L14 8" />
          </svg>
        </span>
      ) : (
        <img
          alt=""
          className="size-14 shrink-0 rounded-lg bg-white object-contain p-1"
          height={56}
          loading="lazy"
          onError={() => setImageFailed(true)}
          src={`${import.meta.env.BASE_URL}badges/${credential.artwork}.png`}
          width={56}
        />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-bold leading-snug">{credential.title}</span>
        <span className="mt-1 block text-sm text-ink">{credential.issuer}</span>
        <span className="mt-2 inline-flex flex-wrap items-center gap-1.5 text-sm font-bold text-cobalt group-hover:underline">
          View on Credly <ArrowIcon />
        </span>
      </span>
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 16 16">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PhotoImage({ photo, className, loading }: {
  photo: ProjectPhoto;
  className: string;
  loading: "eager" | "lazy";
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return imageFailed ? (
    <div className={`grid place-items-center bg-paper p-5 text-center font-mono text-sm ${className}`}>
      Photo unavailable
    </div>
  ) : (
    <img
      alt={photo.alt}
      className={className}
      loading={loading}
      onError={() => setImageFailed(true)}
      src={"src" in photo ? photo.src : `${import.meta.env.BASE_URL}projects/battlebot/${photo.file}.webp`}
    />
  );
}

function DesignGallery({ drawings }: { drawings: (ImageDetails & { src: string })[] }) {
  return (
    <section aria-label="BattleBot CAD drawings" className="grid min-w-0 gap-4 sm:grid-cols-2 md:col-span-2 md:col-start-2">
      {drawings.map((drawing, index) => (
        <figure
          key={drawing.src}
          className={`min-w-0 rounded-xl border-2 border-ink bg-white ${index === 0 ? "sm:col-span-2" : ""}`}
        >
          <PhotoImage
            className={`block w-full rounded-t-[10px] bg-[#e7e8ea] object-contain ${index === 0 ? "aspect-[1338/866]" : "aspect-[3/2]"}`}
            loading="lazy"
            photo={drawing}
          />
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 border-t-2 border-ink px-4 py-1">
            <span className="py-2 font-mono text-sm">{drawing.caption}</span>
            <a
              aria-label={`Open full-size image: ${drawing.caption} (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-bold text-cobalt underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              href={drawing.src}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open full size <ArrowIcon />
            </a>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <a className="group block" href={`/projects/${project.slug}`}>
      <article className="overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[5px_5px_0_#172036] transition-transform duration-200 group-hover:-translate-y-1">
        <div
          className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b-2 border-ink ${project.color}`}
        >
          <div className="absolute left-5 top-5 z-10 rounded-full border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold">
            PROJECT {project.number}
          </div>
          {project.story ? (
            <PhotoImage
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              photo={project.story.hero}
            />
          ) : (
            <div className="grid size-28 place-items-center rounded-full border-2 border-dashed border-ink/50 font-mono text-center text-[10px] uppercase tracking-widest text-ink/70 transition-transform duration-300 group-hover:rotate-6">
              Image
              <br />
              coming soon
            </div>
          )}
        </div>
        <div className="p-6 md:p-7">
          <p className="font-mono text-[11px] uppercase tracking-widest text-cobalt">
            {project.type}
          </p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
            <ArrowIcon />
          </div>
          <p className="mt-3 text-sm leading-6 text-ink/65">{project.note}</p>
        </div>
      </article>
    </a>
  );
}

const processSteps = [
  {
    number: "01",
    title: "Ideation",
    prompt:
      "What sparked the project? Add early sketches, references, user needs, and the problem you wanted to solve.",
  },
  {
    number: "02",
    title: "Design",
    prompt:
      "Show your requirements, tradeoffs, calculations, CAD, circuit diagrams, and the decisions behind the direction.",
  },
  {
    number: "03",
    title: "Prototype",
    prompt:
      "Document the first build. Add fabrication photos, materials, key dimensions, and what you were trying to learn.",
  },
  {
    number: "04",
    title: "Test & fail",
    prompt:
      "What broke, underperformed, or surprised you? Include test setups, data, observations, and honest failure notes.",
  },
  {
    number: "05",
    title: "Redesign & fix",
    prompt:
      "Connect each failure to a change. Show updated parts, revised assumptions, and why the next version was better.",
  },
  {
    number: "06",
    title: "Rinse & repeat",
    prompt:
      "Compare iterations and capture the loop. Add version photos, performance gains, and lessons carried forward.",
  },
];

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="grid min-h-64 place-items-center rounded-2xl border-2 border-dashed border-ink/30 bg-white/40 p-8 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-ink/45">
        {label}
        <br />
        Image / video / diagram
      </p>
    </div>
  );
}

function ProcessVideo({ clip }: { clip: ProjectVideo }) {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <figure className="min-w-0 self-start overflow-hidden rounded-xl border-2 border-ink bg-paper">
      {videoFailed ? (
        <div className="grid aspect-video place-items-center bg-ink p-4 text-center text-sm text-white">
          Video unavailable
        </div>
      ) : (
        <video
          aria-label={clip.title}
          className="block aspect-video w-full bg-ink focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow"
          controls
          playsInline
          poster={clip.poster}
          preload="none"
          src={clip.src}
          onError={() => setVideoFailed(true)}
        />
      )}
      <figcaption className="border-t-2 border-ink px-4 py-3">
        <p className="font-mono text-sm font-bold">{clip.title}</p>
        <p className="mt-1 text-sm leading-6">{clip.caption}</p>
      </figcaption>
    </figure>
  );
}

function ProjectPage({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a className="font-mono text-sm font-bold" href="/">
          KANO<span className="text-cobalt">.BUILD</span>
        </a>
        <a className="nav-link" href="/#projects">
          ← All projects
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20">
          <p className="eyebrow">Project {project.number} · Case study</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.065em]">
            {project.title}
          </h1>
          <div className="mt-10 grid gap-8 border-y-2 border-ink py-6 md:grid-cols-[1fr_2fr]">
            <p className="font-mono text-xs uppercase tracking-widest text-cobalt">
              {project.type}
            </p>
            <p className="max-w-2xl text-lg leading-8 text-ink/65">
              {project.story?.overview ??
                "Add a short project overview here: the challenge, your role, the timeline, and what you ultimately built."}
            </p>
          </div>
          {project.course && (
            <div className="grid border-b-2 border-ink md:grid-cols-4">
              {[
                ["Course", project.course],
                ["Institution", "Purdue University"],
                ["Format", "Team project"],
                ["My role", project.story ? "Team member · Group 37" : "Add your responsibilities"],
              ].map(([label, value]) => (
                <div
                  className="border-ink py-5 md:border-r-2 md:px-5 md:first:pl-0 md:last:border-r-0"
                  key={label}
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/45">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-bold">{value}</p>
                </div>
              ))}
            </div>
          )}
          <div className={`mt-10 rounded-3xl border-2 border-ink p-4 ${project.color}`}>
            {project.story ? (
              <figure className="overflow-hidden rounded-xl border-2 border-ink bg-paper">
                <PhotoImage
                  className="block aspect-[3/2] w-full object-cover"
                  loading="eager"
                  photo={project.story.hero}
                />
                <figcaption className="border-t-2 border-ink px-4 py-3 font-mono text-sm">
                  {project.story.hero.caption}
                </figcaption>
              </figure>
            ) : (
              <ImagePlaceholder label="Final project hero" />
            )}
          </div>
          {project.story && (
            <section aria-labelledby="build-photos" className="mt-10">
              <h2 id="build-photos" className="mb-4 text-2xl font-bold tracking-tight">
                Build &amp; competition photos
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {project.story.gallery.map((photo) => (
                  <figure key={photo.file} className="overflow-hidden rounded-xl border-2 border-ink bg-white">
                    <PhotoImage className="block aspect-[3/2] w-full object-cover" loading="lazy" photo={photo} />
                    <figcaption className="border-t-2 border-ink px-4 py-3 font-mono text-sm">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </section>

        <section className="border-y-2 border-ink bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
            <p className="eyebrow">The process</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Engineering is an iterative loop.
            </h2>
            <div className="mt-14">
              {processSteps.map((step) => {
                const designDrawings = step.number === "02" ? project.story?.design : undefined;
                const entry = project.story?.process[step.number];
                const processPhoto = entry?.photo;
                const processVideo = entry?.video;
                const wideCopy = designDrawings || (entry && !processPhoto && !processVideo);

                return (
                <article
                  className="grid gap-7 border-t-2 border-ink/20 py-10 md:grid-cols-[90px_0.8fr_1.2fr] md:gap-10 md:py-14"
                  key={step.number}
                >
                  <p className="font-mono text-xs font-bold text-cobalt">
                    / {step.number}
                  </p>
                  <div className={wideCopy ? "md:col-span-2" : undefined}>
                    <h3 className="text-3xl font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className={entry ? "mt-4 max-w-2xl text-base leading-7 text-ink" : "mt-4 max-w-md text-sm leading-6 text-ink/60"}>
                      {entry?.summary ?? step.prompt}
                    </p>
                    {!entry && <div className="mt-6 rounded-xl border-2 border-ink/15 bg-paper p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink/45">
                        Notes / findings / decisions
                      </p>
                      <p className="mt-3 text-sm text-ink/40">
                        Add the story of this stage here…
                      </p>
                    </div>}
                    {project.course && !entry && (
                      <div className="mt-3 rounded-xl border-2 border-cobalt/30 bg-cobalt/5 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-cobalt">
                          My contribution
                        </p>
                        <p className="mt-3 text-sm text-ink/40">
                          Clarify what you personally owned, designed, tested,
                          or improved during this stage…
                        </p>
                      </div>
                    )}
                  </div>
                  {designDrawings ? (
                    <DesignGallery drawings={designDrawings} />
                  ) : processVideo ? (
                    <ProcessVideo clip={processVideo} />
                  ) : processPhoto ? (
                    <figure className="min-w-0 self-start overflow-hidden rounded-xl border-2 border-ink bg-paper">
                      <PhotoImage className="block aspect-[4/3] w-full object-contain" loading="lazy" photo={processPhoto} />
                      <figcaption className="border-t-2 border-ink px-4 py-3 font-mono text-sm">
                        {processPhoto.caption}
                      </figcaption>
                    </figure>
                  ) : !entry ? (
                    <ImagePlaceholder label={`${step.title} documentation`} />
                  ) : null}
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <p className="eyebrow">Final outcome</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              What worked—and what’s next.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/65">
              {project.story?.outcome ??
                "Summarize the final performance, what you learned, and the next improvement you would make with more time."}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {(project.story?.metrics ?? [["Key result", "Add metric"], ["Iterations", "Add count"]]).map(([label, value]) => (
                <div key={label} className="rounded-2xl border-2 border-ink p-4 sm:p-5">
                  <p className="font-mono text-sm text-ink">{label}</p>
                  <p className="mt-3 text-xl font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-yellow">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="text-2xl font-bold">Explore another build.</p>
          <a className="primary-link" href="/#projects">
            View all projects
            <ArrowIcon />
          </a>
        </div>
      </footer>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-yellow">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a className="font-mono text-sm font-bold" href="#top">
          KANO<span className="text-cobalt">.BUILD</span>
        </a>
        <nav aria-label="Primary navigation" className="flex items-center gap-5 md:gap-8">
          <a className="nav-link" href="#projects">
            Projects
          </a>
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link hidden sm:block" href="mailto:kitaguchi.kano@gmail.com">
            Say hello
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
          <div className="inline-flex -rotate-2 items-center gap-2 border-2 border-ink bg-yellow px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_#172036]">
            Mechanical Engineering @ Purdue
          </div>
          <h1 className="mt-9 max-w-5xl text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.89] tracking-[-0.07em]">
            Hi, I’m Kano.
            <span className="block text-cobalt">I make things move.</span>
          </h1>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <p className="max-w-2xl text-lg leading-8 text-ink/70 md:text-xl">
              I’m a mechanical engineering student interested in robotics,
              product design, rapid prototyping, and the systems behind
              real-world machines.
            </p>
            <div className="flex md:justify-end">
              <a className="primary-link group" href="#projects">
                See what I’m building
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-3 border-y-2 border-ink py-5 font-mono text-[10px] uppercase tracking-wider md:mt-24 md:text-xs">
            <p>Based in West Lafayette</p>
            <p className="text-center">Class of 2027</p>
            <p className="text-right">Engineer + Maker</p>
          </div>
        </section>

        <section className="bg-cobalt text-white" id="projects">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
            <div className="mb-12 md:mb-16">
              <p className="eyebrow text-white/60">Selected projects</p>
              <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
                Things I’ve built, broken, and built again.
              </h2>
            </div>
            <div className="grid gap-7 text-ink md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.number} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section
          className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-28"
          id="about"
        >
          <div>
            <p className="eyebrow">Currently learning</p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Designing from sketch to working prototype.
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Creo", "MATLAB", "Arduino", "Python", "3D Printing"].map(
                (skill) => (
                  <span
                    className="rounded-full border-2 border-ink px-3 py-1 font-mono text-[11px]"
                    key={skill}
                  >
                    {skill}
                  </span>
                ),
              )}
            </div>
            <section aria-labelledby="credentials-heading" className="mt-10">
              <h3 id="credentials-heading" className="mb-4 text-xl font-bold tracking-tight">
                Certifications &amp; badges
              </h3>
              <ul className="grid gap-3">
                {credentials.map((credential) => (
                  <li key={credential.id}>
                    <CredentialCard credential={credential} />
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div>
            <p className="text-lg leading-8 text-ink/70">
              At Purdue, I study mechanical engineering with a minor in Global
              Engineering Studies. Outside class, you’ll usually find me
              helping students in the rapid prototyping lab, working on a new
              build, or rock climbing.
            </p>
            <div className="mt-10">
              {experience.map(([date, role, company]) => (
                <div
                  className="grid gap-2 border-t-2 border-ink/20 py-5 sm:grid-cols-[110px_1fr] sm:gap-6"
                  key={`${date}-${role}`}
                >
                  <p className="font-mono text-[11px] font-bold tracking-wider text-cobalt">
                    {date}
                  </p>
                  <div>
                    <p className="font-bold">{role}</p>
                    <p className="mt-1 text-sm text-ink/55">{company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-ink bg-yellow">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <p className="eyebrow">Let’s connect</p>
          <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              Have a project in mind?
            </h2>
            <a
              className="primary-link"
              href="mailto:kitaguchi.kano@gmail.com"
            >
              Email me
              <ArrowIcon />
            </a>
          </div>
          <div className="mt-14 flex flex-wrap justify-between gap-4 border-t-2 border-ink/20 pt-5 font-mono text-[11px] uppercase tracking-wider">
            <p>© 2026 Kano Kitaguchi</p>
            <a
              className="font-bold hover:text-cobalt"
              href="https://linkedin.com/in/kano-kitaguchi/"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  const project = projects.find((item) => item.slug === slug);

  if (project) {
    return <ProjectPage project={project} />;
  }

  return <Portfolio />;
}
