import { TitleArt } from "./TitleArt";
import { TitleMenu } from "./TitleMenu";
import "./title.css";

/** The first screen, laid out like the title screen of a game: a name, a night and a menu. */
export function TitleScreen() {
  return (
    <section className="title under-bar" aria-label="Introduction">
      <TitleArt />
      <div className="wrap title-copy">
        <h1 className="title-name">
          <span>Muhammed</span> <span>Cengiz</span>
        </h1>
        <div className="title-below">
          <p className="title-role">Full-stack developer in Toronto</p>
          <p className="title-pitch">
            I build the software behind real bookings and real payments. Open to full-time roles, GTA or remote. Canadian
            permanent resident.
          </p>
          <TitleMenu />
        </div>
      </div>
    </section>
  );
}
