import {
  FaGithub,
  FaLinkedin,
  FaDownload
} from "react-icons/fa";

function Home() {

  const downloadCV = () => {
    const link = document.createElement("a");

    link.href = "/CV_Ajithkar.pdf";
    link.download = "Ajithkar_CV.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-5">

      <img
        src="/portfolio-pic.png"
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover border-4 border-gray-200 mb-6"
      />

      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm Ajithkar
        <br />
        Palanivel
      </h1>

      <p className="text-gray-500 text-lg mb-8">
        Beginner Full-Stack Developer building clean,
        functional web experiences.
      </p>

      <div className="flex gap-6 text-3xl mb-8">

        <a
          href="https://github.com/Ajithkar"
          target="_blank"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/Ajithkar"
          target="_blank"
        >
          <FaLinkedin />
        </a>

      </div>

      <button
        onClick={downloadCV}
        className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition"
      >
        <FaDownload />
        Download CV
      </button>

    </section>
  );
}

export default Home;