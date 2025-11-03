import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div>
            <h1 className="mb-6">About VESTO</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Born from the streets, built for those who dare to stand out.
            </p>
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              VESTO is more than just clothing—it's a statement. We create
              premium streetwear that speaks without words. Our pieces are
              designed for individuals who lead, not follow, and who understand
              that true style is timeless.
            </p>

            <p>
              Each collection is carefully crafted using heavyweight cotton and
              features bold, minimal designs that make an impact. We believe in
              quality over quantity, substance over trends, and authenticity
              over conformity.
            </p>

            <p>
              From concept to creation, every piece is made with intention. We
              partner with ethical manufacturers and use premium materials to
              ensure our products not only look good but last for years to come.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="space-y-2">
              <h3>Our Mission</h3>
              <p className="text-muted-foreground">
                To create streetwear that empowers individuals to express their
                authentic selves through bold, minimal design.
              </p>
            </div>

            <div className="space-y-2">
              <h3>Our Values</h3>
              <p className="text-muted-foreground">
                Quality, authenticity, and bold expression. We stand for those
                who refuse to blend in.
              </p>
            </div>

            <div className="space-y-2">
              <h3>Our Promise</h3>
              <p className="text-muted-foreground">
                Premium materials, ethical production, and designs that last
                beyond seasons.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
