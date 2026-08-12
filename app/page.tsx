import MobileMenu from "./MobileMenu";
import OrderForm from "./OrderForm";
const WHATSAPP_NUMBER = "2349048634020";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf8] text-[#241b1d]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" aria-label="SMART Cakes & Chops">
            <img
              src="/images/logo.webp"
              alt="SMART Cakes & Chops"
              className="h-16 w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a href="#home" className="hover:text-[#e62963]">
              Home
            </a>

            <a href="#products" className="hover:text-[#e62963]">
              Products
            </a>

            <a href="#academy" className="hover:text-[#e62963]">
              Baking Academy
            </a>

            <a href="#about" className="hover:text-[#e62963]">
              About
            </a>

            <a href="#contact" className="hover:text-[#e62963]">
              Contact
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#e62963] px-5 py-3 text-white hover:bg-[#c91e53]"
            >
              Order on WhatsApp
            </a>
          </nav>

          <MobileMenu />
        </div>
      </header>

      {/* HERO */}
      <section id="home">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:py-14 md:grid-cols-2 md:gap-10 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-[#e62963]">
              Cakes • Chops • Baking Academy
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
              SMART
              <br />
              <span className="text-[#e62963]">CAKES</span> & CHOPS
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Delicious cakes, tasty small chops and beautiful treats made
              specially for your celebrations, events and special moments.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-[#e62963] px-7 py-4 font-bold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-1"
              >
                Explore Products
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[#e62963] px-7 py-4 font-bold text-[#e62963] transition hover:bg-[#e62963] hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[3rem] bg-pink-100 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2.5rem] bg-pink-100 shadow-2xl">
              <img
                src="/images/hero.webp"
                alt="SMART Cakes & Chops"
                className="h-[430px] w-full object-cover md:h-[550px]"
              />
            </div>
          </div>
        </div>
      </section>

      
      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-center">
          <span className="font-bold text-[#e62963]">OUR PRODUCTS</span>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Deliciousness for Every Occasion
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            From beautiful celebration cakes to delicious small chops, SMART
            Cakes & Chops is ready to make your occasion special.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <Product
            image="/images/cake.webp"
            name="Birthday Cakes"
            description="Beautiful cakes for birthdays and special celebrations."
          />

          <Product
            image="/images/wedding-cake.webp"
            name="Wedding Cakes"
            description="Elegant cakes designed for your memorable day."
          />

          <Product
            image="/images/parfait.webp"
            name="Parfait"
            description="Delicious and refreshing parfait made with quality ingredients."
          />

          <Product
            image="/images/chops.webp"
            name="Small Chops"
            description="Freshly prepared small chops for parties and events."
          />
        </div>
      </section>

      <OrderForm />

      {/* ABOUT */}
      <section id="about" className="bg-[#fff0f5]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:gap-10 sm:py-20 md:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] bg-pink-100 shadow-lg">
            <img
              src="/images/about.webp"
              alt="SMART Cakes & Chops"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <span className="font-bold text-[#e62963]">
              ABOUT SMART CAKES & CHOPS
            </span>

            <h2 className="mt-3 text-4xl font-black">
              Creating Sweet Moments, One Order at a Time.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              SMART Cakes & Chops is committed to creating delicious,
              beautiful and memorable cakes, small chops and treats for
              different occasions.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether it is a birthday, wedding, party, corporate event or
              simply a special treat, we put care and creativity into every
              order.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full bg-[#e62963] px-7 py-4 font-bold text-white hover:bg-[#c91e53]"
            >
              Talk to Us
            </a>
          </div>
        </div>
      </section>

      {/* CEO */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <div className="grid items-center gap-8 rounded-[2rem] bg-white p-5 shadow-xl sm:gap-10 sm:rounded-[2.5rem] sm:p-6 md:grid-cols-2 md:p-10">
          <div className="overflow-hidden rounded-[2rem] bg-pink-100">
            <img
              src="/images/ceo.webp"
              alt="CEO of SMART Cakes & Chops"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div>

            <h2 className="mt-3 text-4xl font-black">
  Meet Sunday Miracle
</h2>

<p className="mt-5 leading-8 text-gray-600">
  Sunday Miracle is the founder and creative mind behind SMART Cakes & Chops.
  A graduate of the Department of Statistics, she combines her passion for
  creativity, precision and entrepreneurship with about six years of
  experience in baking.
</p>

<p className="mt-4 leading-8 text-gray-600">
  Over the years, she has developed her skills in cake baking, decoration
  and the preparation of delicious treats, building SMART Cakes & Chops
  with a commitment to quality, beautiful presentation and customer
  satisfaction.
</p>

<p className="mt-4 leading-8 text-gray-600">
  Beyond creating delicious products, She is passionate about helping
  others discover the art and business of baking and encouraging aspiring
  bakers to turn their skills into meaningful opportunities.
</p>
            <a
              href="#academy"
              className="mt-7 inline-block rounded-full bg-[#e62963] px-7 py-4 font-bold text-white hover:bg-[#c91e53]"
            >
              Visit Baking Academy
            </a>
          </div>
        </div>
      </section>

      {/* BAKING ACADEMY */}
      <section id="academy" className="bg-[#fff0f5] px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="font-bold text-[#e62963]">
              SMART BAKING ACADEMY
            </span>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Learn. Bake. Create.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              Learn practical baking and decoration skills from beginner level
              and develop skills you can use personally or professionally.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3 md:gap-6">
            <Course
              icon="🎂"
              title="Cake Baking"
              description="Learn how to bake delicious and well-structured cakes."
            />

            <Course
              icon="🎨"
              title="Cake Decoration"
              description="Learn cake decoration, finishing and presentation techniques."
            />

            <Course
              icon="🍢"
              title="Small Chops"
              description="Learn how to prepare popular small chops for personal or commercial use."
            />
          </div>

          <div className="mt-10 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-[#e62963] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1"
            >
              Enquire About Classes
            </a>
          </div>
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="bg-[#e62963] px-5 py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">
              Ready to Place an Order?
            </h2>

            <p className="mt-2 text-pink-100">
              Send us a message and let&apos;s discuss what you need.
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-4 font-black text-[#e62963] shadow-lg transition hover:scale-105"
          >
            Chat With Us
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <div className="text-center">
          <span className="font-bold text-[#e62963]">CONTACT US</span>

          <h2 className="mt-3 text-4xl font-black">
            Let&apos;s Talk About Your Order
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Need a cake, small chops or information about our baking academy?
            Send us a message on WhatsApp.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-[#e62963] px-8 py-4 font-bold text-white shadow-lg hover:bg-[#c91e53]"
          >
            Message Us on WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#21191b] px-5 py-10 sm:py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <img
                src="/images/logo.webp"
                alt="SMART Cakes & Chops"
                className="h-20 w-auto object-contain"
              />

              <p className="mt-4 max-w-md text-sm leading-6 text-gray-400">
                Delicious cakes, tasty chops and beautiful treats made for your
                special moments.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#ff4c82]">Quick Links</h3>

              <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400">
                <a href="#home" className="hover:text-white">
                  Home
                </a>

                <a href="#products" className="hover:text-white">
                  Products
                </a>

                <a href="#academy" className="hover:text-white">
                  Baking Academy
                </a>

                <a href="#about" className="hover:text-white">
                  About
                </a>

                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[#ff4c82]">Get In Touch</h3>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full bg-[#e62963] px-6 py-3 text-sm font-bold text-white hover:bg-[#c91e53]"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
            © 2026 SMART Cakes & Chops. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-2 font-bold">{title}</h3>

      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}

function Product({
  image,
  name,
  description,
}: {
  image: string;
  name: string;
  description: string;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      
      <div className="relative h-64 overflow-hidden bg-pink-50 sm:h-56">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-black">
          {name}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          {description}
        </p>

        <a
          href="#order"
          className="mt-5 inline-block rounded-full border border-[#e62963] px-5 py-2 text-sm font-bold text-[#e62963] hover:bg-[#e62963] hover:text-white"
        >
          Order Now →
        </a>
      </div>

    </div>
  );
}

function Course({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="text-6xl">{icon}</div>

      <h3 className="mt-5 text-xl font-black">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-gray-500">
        {description}
      </p>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block font-bold text-[#e62963]"
      >
        Learn More →
      </a>
    </div>
  );
}