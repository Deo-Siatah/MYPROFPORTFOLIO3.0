export function AboutMe() {
  return (
    <section className="border-hairline border-x-0 border-b-0 py-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-10">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-steel">About</p>
            <h2 className="mt-4 text-[42px] md:text-[52px] font-normal text-snow tracking-[-0.025em] leading-[1]">
              This is me
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[18px] font-normal text-snow tracking-[-0.017em] leading-[1.4]">
              Hello am Siatah.
            </p>
            <p className="text-[15px] text-fog leading-[1.6] tracking-[-0.011em] max-w-[62ch]">
              Motivated and purpose-driven Backend Developer currently pursuing a B.Sc. in Computer Science at Maasai Mara University. Graduate of the Power Learn Project Africa and TechCrush Africa, with hands-on experience in the MERN stack and AI integrations. Passionate about building secure, scalable, and impactful digital solutions. Currently deepening expertise in agentic AI, building RAG-powered systems and intelligent automation solutions at scale
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}