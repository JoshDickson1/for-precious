import { IrisScroll } from "@/components/ui/iris-scroll";

const HEAT = {
  src: "https://cdn.21st.dev/assets/mirror/56/568de028f92375c3a70e1ec1a3755c218f95e2a7813d5bd5580195da66bebea6.webp",
  alt: "Blurred dancers moving through orange light",
};

export function IrisCta() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#0B0508] text-white">
      <IrisScroll
        text="Every big picture starts as one small point."
        at={6}
        image={HEAT}
        length={2}
        ground="#0B0508"
        frameBackground="linear-gradient(160deg,#FF2E9A 0%,#C2005F 38%,#3A001C 68%,#0B0508 100%)"
        ink="#FFFFFF"
        weight={500}
        containHeart
      >
        <div className="flex h-full flex-col justify-end bg-[linear-gradient(0deg,rgba(0,0,0,0.55),transparent_58%)] p-[5vw] pb-28 text-white sm:pb-[7vh]">
          <h3 className="max-w-[13ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.92] font-medium tracking-[-0.045em]">
            A whole world, built around you.
          </h3>
          <p className="mt-5 max-w-[28rem] text-[17px] leading-[25px] text-white/80">
            It started as one small thought of you. Everything else - the
            pages, the notes, the little things - grew from there.
          </p>
        </div>
      </IrisScroll>
    </section>
  );
}

export default IrisCta;
