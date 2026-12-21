import Link from "next/link";
import Chat from "../../components/Chat";
import Icon from "../../components/Icon";
import Nav from "../../components/Nav";

export default function Demo() {
  return (
    <>
      <main className="stage">
        <Nav />
        <section className="intro-video">
          <h1>Watch the intro</h1>
          <video controls playsInline preload="metadata" poster="/intro.jpg" src="/intro.mp4">Your browser cannot play this video.</video>
        </section>
        <Link className="btn" href="/play">Play the quest <Icon name="play" /></Link>
      </main>
      <Chat greeting="Watch the intro, then ask me anything about Dystil." />
    </>
  );
}
