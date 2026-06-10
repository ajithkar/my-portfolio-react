function Projects() {
  return (
    <section className="min-h-screen pt-28 px-6">

      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">
            Task Manager App
          </h3>

          <p className="text-gray-600 mb-4">
            Responsive CRUD application using React.
          </p>

          <div className="space-x-4">
            <a href="#" className="text-blue-600">
              Live Demo →
            </a>

            <a href="#" className="text-blue-600">
              Source Code →
            </a>
          </div>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">
            Weather Dashboard
          </h3>

          <p className="text-gray-600 mb-4">
            Weather app using OpenWeather API.
          </p>

          <div className="space-x-4">
            <a href="#" className="text-blue-600">
              Live Demo →
            </a>

            <a href="#" className="text-blue-600">
              Source Code →
            </a>
          </div>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="text-xl font-bold mb-3">
            Portfolio Site
          </h3>

          <p className="text-gray-600 mb-4">
            Personal portfolio built with React.
          </p>

          <div className="space-x-4">
            <a href="#" className="text-blue-600">
              Live Demo →
            </a>

            <a href="#" className="text-blue-600">
              Source Code →
            </a>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Projects;