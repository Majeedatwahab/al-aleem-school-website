import Header from "./Header";
import Footer from "./Footer";
import Hero from "./Hero";
import About from "./About"
import Programs from "./Programs";
import Events from "./Events";
import Contact from "./Contact";

export default function HomePage(){
    return(
        <>
            <main className="min-h-screen">
            <Header />
            <Hero />

            <About />
            <Programs />
            <Events />
            <Contact />
                <Footer />

                
        </main>
        </>
    )
}