import Hero from "./ui/components/Hero";
import Services from "./ui/components/Services";
import Teachers from "./ui/components/Teachers";
export default async function Home() {
  return (
    <div>
      <main>
      <Hero />
      <Services />
      <Teachers />
      </main>
    </div>
  );
}
