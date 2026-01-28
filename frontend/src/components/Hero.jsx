function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center">
      <img
        src="/hero.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-green-900/60"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-white px-6">
        <h1 className="text-5xl font-bold mb-4">
          Maîtrisez le Coran et l’Arabe
        </h1>
        <p className="text-lg mb-6">
          Apprentissage structuré, intelligent et accessible.
        </p>

        <div className="flex gap-4">
          <a
            href="/login"
            className="bg-green-600 px-6 py-3 rounded-lg"
          >
            Commencer
          </a>
          <a
            href="/courses"
            className="border px-6 py-3 rounded-lg"
          >
            Voir les cours
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
