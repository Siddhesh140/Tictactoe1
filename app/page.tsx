import { PreviewProvider } from "@/components/ui/preview";
import { Categories, Hero, Nav, Ribbon } from "@/components/sections/top";
import { ListFree, NewOnBns, Recommends, Requirements, Storefronts, Who } from "@/components/sections/middle";
import { Checks, Faq, Footer, PhoneBar, Ready, TabBar } from "@/components/sections/bottom";

export default function Home() {
  return (
    <PreviewProvider>
      <Ribbon />
      <Nav />
      <main>
        <Hero />
        <Categories />
        <NewOnBns />
        <Who />
        <ListFree />
        <Recommends />
        <Requirements />
        <Storefronts />
        <Checks />
        <Faq />
        <Ready />
      </main>
      <Footer />
      <PhoneBar />
      <TabBar />
    </PreviewProvider>
  );
}
