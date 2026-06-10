function Stack() {

  const techs = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Git/GitHub"
  ];

  return (
    <section className="min-h-screen pt-28 px-6">

      <h2 className="text-4xl font-bold text-center mb-12">
        Current Stack
      </h2>

      <div className="flex flex-wrap justify-center gap-4">

        {techs.map((tech, index) => (
          <span
            key={index}
            className="bg-gray-100 px-5 py-3 rounded-lg shadow-sm"
          >
            {tech}
          </span>
        ))}

      </div>

    </section>
  );
}

export default Stack;