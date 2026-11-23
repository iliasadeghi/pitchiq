import { Container } from '../ui/Container';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { ShareButton } from '../ui/ShareButton';
import { WaitlistForm } from './WaitlistForm';

export default function FinalCta() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="dark-zone relative isolate overflow-hidden rounded-3xl border border-line/10 px-6 py-16 text-center sm:px-12 sm:py-24">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Photo
                photo="fansStand"
                alt=""
                sizes="(min-width: 1280px) 1280px, 100vw"
                widths={[800, 1400]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/50" />
              <div className="stripes absolute inset-0" />
              <div className="absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-volt/25 blur-[100px]" />
            </div>
            <h2 id="waitlist-title" className="display mx-auto max-w-4xl text-6xl sm:text-8xl">
              Your rival is <span className="text-volt">waiting.</span>
            </h2>
            <p className="mx-auto mb-10 mt-5 max-w-xl text-lg text-ink/85">
              Join the early-access list and get the first invites to ranked duels and the Weekly
              Cup. Free to play, always.
            </p>
            <WaitlistForm />
            <div className="mt-8 flex flex-col items-center gap-3">
              <p className="text-sm text-muted">Already know who you want to beat?</p>
              <ShareButton />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
