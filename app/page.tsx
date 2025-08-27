// app/page.js
export default function Home() {
  return (
    <div className="font-sans bg-white text-gray-900">
      {/* Navbar */}
      <header className="w-full sticky top-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xl text-violet-700">Nimbus</span>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-violet-700">Home</a>
            <a href="#" className="hover:text-violet-700">Pages</a>
            <a href="#" className="hover:text-violet-700">Portfolio</a>
            <a href="#" className="hover:text-violet-700">About</a>
          </nav>
          <button className="bg-violet-500 hover:bg-violet-700 text-white px-4 py-2 rounded-xl text-sm font-medium">
            Contact Me
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6 py-20 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi! I'm <span className="text-violet-500 ">Faith Faliatha Oktavio</span> <br />
            <span className="text-gray-700">Web Designer</span>
          </h1>
          <p className="mt-6 text-gray-600">
            “Passionate in Web Development, Business Analysis, and Web Design, I focus on building modern, user-friendly, and strategic digital solutions that bring real impact.”
          </p>
          <div className="mt-6 flex space-x-4">
            <button className="bg-violet-500 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-medium">
              Hire Me
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:border-violet-500 hover:text-violet-500">
              My CV
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="./saya.svg.jpg"
            alt="Profile"
            className="rounded-2xl w-95 h-auto object-cover"
          />
        </div>
      </section>


      {/* Hi There Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-20 items-center">
        <div className="relative">
          <div className="bg-yellow-400 absolute top-0 left-0 w-60 h-60 rounded-full -z-10"></div>
          <img src="./orang profesional.jpeg" alt="Hi There" className="w-200 mx-auto h-auto rounded-3xl" />
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Need Creative Design? I can Help You!</h3>
          <p className="text-gray-600 mb-6">
            I specialize in Web Development, Business Analysis, and Web Design, creating modern, efficient, and user-friendly solutions tailored to your needs.
          </p>
          <div className="flex space-x-4 text-gray-500">
            <a href="#">🌐</a>
            <a href="#">🐦</a>
            <a href="#">📷</a>
            <a href="#">💼</a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-bold mb-6">What My Skills Include</h3>
        <div className="space-y-6">
          {[
            { skill: "Web Developmen", value: "90%" },
            { skill: "Bussiness Analist", value: "80%" },
            { skill: "Web Design", value: "85%" },

          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm font-medium mb-1">
                <span>{item.skill}</span>
                <span>{item.value}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-violet-500 h-3 rounded-full"
                  style={{ width: item.value }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
        {[
          "Web Developer",
          "Bussiness Analist",
          "Web Design",
        ].map((service, i) => (
          <div
            key={i}
            className="shadow-lg p-6 rounded-2xl hover:shadow-xl transition text-center"
          >
            <div className="text-4xl mb-4">
              
              <img src="./iconfigma.svg"
              alt="iconfigma"
              className="flex flex-col items-center container mx-auto w-10"
              />
              
            </div>
            <h4 className="font-semibold">{service}</h4>
          </div>
        ))}
</section>
    </div>
  );
}