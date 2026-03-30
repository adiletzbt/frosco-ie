import { Navigation } from "@/components/frosco/navigation"
import { Hero } from "@/components/frosco/hero"
import { IQFTechnology } from "@/components/frosco/iqf-technology"
import { About } from "@/components/frosco/about"
import { Services } from "@/components/frosco/services"
import { Products } from "@/components/frosco/products"
import { Gallery } from "@/components/frosco/gallery"
import { Contact } from "@/components/frosco/contact"
import { Footer } from "@/components/frosco/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <IQFTechnology />
      <About />
      <Services />
      <Products />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}
