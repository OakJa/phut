import Image from "next/image";

const skillGroups = [
  {
    title: "IT SUPPORT",
    description: "เครื่องมือและระบบที่คุ้นเคย",
    skills: ["Cisco", "Docker", "Microsoft Office", "Google Workspace"],
  },
  {
    title: "PROGRAMMING",
    description: "ภาษาและเทคโนโลยีที่ใช้พัฒนา",
    skills: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "Java",
      "C#",
      "SQL",
      "SQLite",
      "Prisma",
    ],
  },
  {
    title: "AI & DATA",
    description: "เครื่องมือและแนวคิดจากโครงงาน",
    skills: ["AI", "TF-IDF", "Information Retrieval", "Jupyter Notebook"],
  },
];

const fareUpSkills = [
  "Next.js",
  "TypeScript",
  "SQLite",
  "Prisma ORM",
  "NextAuth",
  "OpenStreetMap",
  "Leaflet",
  "OSRM",
];

const textSearchSkills = ["Python", "Streamlit", "TF-IDF", "Cosine Similarity"];

function ExternalLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
        secondary
          ? "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          : "bg-slate-950 text-white hover:bg-sky-800"
      }`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (เปิดในแท็บใหม่)</span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] font-sans text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#home"
          className="font-semibold tracking-tight text-slate-950"
          aria-label="กลับไปส่วนต้นหน้า"
        >
          PHUTTHIPONG<span className="text-sky-600">.</span>
        </a>
        <nav className="flex items-center gap-3 text-xs font-medium text-slate-600 sm:gap-5 sm:text-sm">
          <a className="transition hover:text-sky-700" href="#projects">
            Projects
          </a>
          <a
            className="hidden transition hover:text-sky-700 sm:inline"
            href="#experience"
          >
            Achievement
          </a>
          <a className="transition hover:text-sky-700" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 pb-12 sm:px-8 sm:pb-16">
        <section
          id="home"
          className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white shadow-[0_28px_80px_rgba(15,23,42,0.16)] sm:px-10 sm:py-14 lg:px-14"
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-48 left-1/3 -z-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
          />

          <div className="grid items-center gap-10 md:grid-cols-[1fr_260px] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-sky-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                กำลังมองหาโอกาสฝึกงาน
              </span>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">
                IT SUPPORT <span className="text-white/40">/</span> PROGRAMMER{" "}
                <span className="text-white/40">/</span> AI ENGINEER
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                พุทธิพงษ์ งามจัตุรัส
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                นักศึกษาวิทยาการคอมพิวเตอร์และสารสนเทศ มหาวิทยาลัยขอนแก่น
                สนใจงานสนับสนุนด้าน IT การพัฒนาโปรแกรม และการประยุกต์ใช้ AI
                พร้อมเรียนรู้และร่วมพัฒนาโครงงานกับทีม
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                  href="#projects"
                >
                  ดูโปรเจกต์
                  <span className="ml-2" aria-hidden="true">
                    ↓
                  </span>
                </a>
                <ExternalLink
                  href="https://github.com/OakJa"
                  secondary
                >
                  GitHub Profile
                </ExternalLink>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[240px] md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-2xl">
                <Image
                  src="/bd301448-cd92-4f6d-ba9d-ea10108f2522.jpg"
                  alt="พุทธิพงษ์ งามจัตุรัส"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 240px, 260px"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">การศึกษา</p>
            <p className="mt-2 font-semibold text-slate-900">มหาวิทยาลัยขอนแก่น</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              คณะสหวิทยาการ · วิทยาการคอมพิวเตอร์และสารสนเทศ
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">ชั้นปี / เกรดเฉลี่ย</p>
            <p className="mt-2 font-semibold text-slate-900">ชั้นปีที่ 3</p>
            <p className="mt-1 text-sm text-slate-600">GPA 3.49</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">ตำแหน่งที่สนใจ</p>
            <p className="mt-2 font-semibold text-slate-900">IT Support</p>
            <p className="mt-1 text-sm text-slate-600">Programmer · AI Engineer</p>
          </div>
        </section>

        <section id="projects" className="scroll-mt-6 pt-5">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
                Selected work
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                Projects<span className="text-sky-600">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">
              ตัวอย่างโปรเจกต์ด้าน Full-stack development และการค้นคืนสารสนเทศ
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-5">
            <article className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_16px_50px_rgba(15,23,42,0.07)] sm:p-8 lg:col-span-3">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-100 blur-2xl"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-800">
                    Full-Stack Web Application
                  </span>
                  <span className="text-sm text-slate-500">Project 01</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950 sm:text-3xl">
                  FareUp
                </h3>
                <p className="mt-1 text-slate-600">
                  เว็บแอปพลิเคชันเรียกรถรับส่ง
                </p>
                <p className="mt-4 leading-7 text-slate-600">
                  ระบบเรียกรถที่เชื่อมผู้โดยสาร คนขับ และผู้ดูแลระบบไว้ในแพลตฟอร์มเดียว
                  พร้อมแสดงค่าโดยสารและค่าคิวอย่างชัดเจน
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    ระบบสมาชิกและสิทธิ์การใช้งานแยกตามบทบาท
                    พร้อมล็อกอินผ่าน NextAuth และ GitHub OAuth
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    ใช้ OpenStreetMap, Leaflet และ OSRM
                    คำนวณระยะทางตามเส้นทางถนน ค่าโดยสาร
                    และติดตามตำแหน่ง GPS สำหรับคนขับ
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    จัดการข้อมูลด้วย SQLite และ Prisma ORM
                    พร้อมแพ็กเกจสมาชิกที่จัดลำดับการมองเห็นงานของคนขับ
                  </li>
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="เทคโนโลยีที่ใช้">
                  {fareUpSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <ExternalLink href="https://projetc-alpha.vercel.app/">
                    เปิดเว็บ FareUp
                  </ExternalLink>
                  <ExternalLink
                    href="https://github.com/OakJa/Projetc"
                    secondary
                  >
                    ดู Source Code
                  </ExternalLink>
                </div>
              </div>
            </article>

            <article className="flex flex-col rounded-[1.75rem] bg-[#102238] p-6 text-white shadow-[0_16px_50px_rgba(15,23,42,0.12)] sm:p-8 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-200">
                  NLP · Text Retrieval
                </span>
                <span className="text-sm text-slate-400">Project 02</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold">ระบบค้นคืนข้อความ</h3>
              <p className="mt-1 text-slate-300">วิเคราะห์คำและจัดอันดับเอกสาร</p>
              <p className="mt-4 flex-1 leading-7 text-slate-300">
                พัฒนาโปรแกรมค้นคืนสารสนเทศสำหรับข้อความภาษาไทยและภาษาอังกฤษ
                โดยเขียนการคำนวณ TF, IDF และ TF-IDF ตามสูตร
                แล้วใช้ Cosine Similarity จัดอันดับเอกสารตามความเกี่ยวข้อง
              </p>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">สิ่งที่ทำในโปรเจกต์</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  แสดงขั้นตอนการคำนวณน้ำหนักคำและคะแนนค้นหาให้ตรวจสอบได้
                  พร้อมตัวอย่างประกอบในแอปและ Jupyter Notebook
                </p>
              </div>
              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label="เทคโนโลยีที่ใช้"
              >
                {textSearchSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <ExternalLink
                  href="https://github.com/OakJa/AI_contxtx"
                  secondary
                >
                  ดูโปรเจกต์บน GitHub
                </ExternalLink>
              </div>
            </article>
          </div>
        </section>

        <section className="grid gap-5 pt-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div
            id="experience"
            className="scroll-mt-6 rounded-[1.75rem] border border-amber-200/70 bg-gradient-to-br from-amber-50 to-white p-6 shadow-sm sm:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800">
              Achievement
            </p>
            <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  MEDI-HACK MAKEATHON
                </h2>
                <p className="mt-1 text-slate-600">HEARING AID · ทีม 6</p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-900">
                รางวัลที่ 2
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              ร่วมพัฒนาผลงานนวัตกรรมด้านอุปกรณ์การแพทย์และได้รับรางวัลรองชนะเลิศอันดับ 1
              ในการแข่งขันเดือนกันยายน พ.ศ. 2568
            </p>
            <a
              className="mt-4 inline-flex text-sm font-semibold text-sky-800 underline decoration-sky-300 underline-offset-4 hover:text-sky-950"
              href="https://www.kku.ac.th/th/247521/"
              target="_blank"
              rel="noopener noreferrer"
            >
              อ่านข่าวจากมหาวิทยาลัยขอนแก่น
              <span className="sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          </div>

          <div className="rounded-[1.75rem] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
              Skills
            </p>
            <div className="mt-4 space-y-4">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h2 className="text-sm font-semibold text-slate-900">
                      {group.title}
                    </h2>
                    <p className="text-xs text-slate-500">{group.description}</p>
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer
          id="contact"
          className="scroll-mt-6 rounded-[1.75rem] bg-slate-950 px-6 py-7 text-white sm:px-8"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
                Contact
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                สนใจร่วมงานหรือพูดคุยเรื่องฝึกงาน
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-100"
                href="mailto:phutthipong.n@gmail.com"
              >
                ส่งอีเมล
              </a>
              <a
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="tel:0982249487"
              >
                โทร 098-224-9487
              </a>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm text-slate-400">
            <p>พุทธิพงษ์ งามจัตุรัส · นักศึกษาชั้นปีที่ 3</p>
            <a
              className="transition hover:text-white"
              href="https://github.com/OakJa"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/OakJa
              <span className="sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
