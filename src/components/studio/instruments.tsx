import { Studio } from "./studio";

export const Instruments = () => (
  <section
    className="mb-wide-gutter border-rule py-studio mx-auto w-(--frame) border-y"
    id="guitars"
  >
    <div className="phone:mb-6 phone:block mb-11 flex items-end justify-between gap-8">
      <h2 className="text-rig phone:text-rig-mobile">
        Pick your <em className="text-accent not-italic">rig.</em>
      </h2>
      <p className="laptop:max-w-[44%] phone:mt-4.5 phone:max-w-none mb-1 max-w-[27em]">
        Play the solo from Michael Jackson’s “Beat It” and switch guitars as it
        plays. Choose Frets for a closer look.
      </p>
    </div>
    <Studio />
  </section>
);
