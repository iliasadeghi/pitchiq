import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { ShareButton } from '../ui/ShareButton';
import { WaitlistForm } from './WaitlistForm';

export default function FinalCta() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="dark-zone relative isolate overflow-hidden rounded-panel bg-pitch px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="diagonals absolute inset-0 -z-10" />
            <h2 id="waitlist-title" className="mx-auto max-w-3xl text-4xl sm:text-6xl">
              Your rival is <span className="text-volt">waiting.</span>
            </h2>
            <p className="mx-auto mb-8 mt-4 max-w-xl text-lg text-ink/85">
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
