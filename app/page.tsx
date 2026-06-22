import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:px-10">
        <section className="grid gap-10 rounded-3xl bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:grid-cols-[320px_1fr] sm:p-10">
          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <div className="relative h-72 w-72 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-sm">
              <Image
                src="/669836763_2167378420763543_8947820305818361221_n.jpg"
                alt="นาย พุทธิพงษ์ งามจัตุรัส"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Portfolio</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                นาย พุทธิพงษ์ งามจัตุรัส
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
                นักเจนเอไอผู้เชี่ยวชาญการใช้งาน AI สร้างสรรค์ผลงานครบเครื่อง ทั้งงานออกแบบการสื่อสารและการพัฒนาโซลูชันอัตโนมัติ
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:pt-4">
            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">ข้อมูลติดต่อ</h2>
              <div className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
                <p><span className="font-semibold">อีเมล:</span> HehehahaA@gmail.com</p>
                <p><span className="font-semibold">เบอร์ติดต่อ:</span> 000000000000-1</p>
                <p><span className="font-semibold">รหัสนักศึกษา:</span> 673450038-0</p>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">ทักษะ</h2>
              <p className="mt-5 text-slate-700">การเจนเอไอมือโปร, การออกแบบเนื้อหา, การปรับใช้งาน AI เพื่อแก้ปัญหาเชิงธุรกิจและการแพทย์</p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">การศึกษา</h2>
              <p className="mt-5 text-slate-700">iskku</p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">ผลงานเด่น</h2>
              <p className="mt-5 text-slate-700">เคยเข้าร่วมแฮกกาตอนของลาวในหัวข้อทางการแพทย์และได้ที่ 2 โดยออกแบบให้มองสบายตา</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
