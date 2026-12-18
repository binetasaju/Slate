import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { sampleSheet } from './lib/sample';

export default function App() {
  const sheet = sampleSheet();
  return (
    <main>
      <Hero day={sheet.day} />
      <Timeline sheet={sheet} />
    </main>
  );
}
