import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "./button";

const WHATSAPP_LINK = "https://wa.me/905551490731";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Luxury", "Beachfront", "Exclusive", "Modern", "Beautiful"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative z-10">
      <div className="container mx-auto px-4">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div>
            <Button variant="secondary" size="sm" className="gap-4 rounded-full px-6 bg-white/80 backdrop-blur-sm text-charcoal hover:bg-white border border-charcoal/10">
              Alanya, Oba & Sol Garden Residence <MoveRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl lg:text-8xl max-w-4xl tracking-widest text-center font-primary uppercase">
              <span className="text-charcoal block mb-2">Mustafa Genc</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 italic font-light text-charcoal/80">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-charcoal/70 max-w-2xl text-center mx-auto mt-4 font-light italic">
              Find Your Dream Home in Alanya & Oba — Expert Guidance Every Step of the Way.
            </p>
          </div>
          <div className="flex flex-row gap-4 mt-8">
            <Button size="lg" className="gap-4 bg-charcoal text-white hover:bg-gold tracking-widest uppercase rounded-sm" asChild>
              <a href="#properties">
                View Properties <MoveRight className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" className="gap-4 border-charcoal text-charcoal hover:bg-charcoal hover:text-white tracking-widest uppercase rounded-sm" variant="outline" asChild>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                <PhoneCall className="w-4 h-4" /> Contact Mustafa
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
