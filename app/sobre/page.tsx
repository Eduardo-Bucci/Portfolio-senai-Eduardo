import Image from "next/image";

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-8 py-20"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        	
        <div>
          <h2 className="text-5xl font-bold mb-6 text-cyan-400">
            Sobre Mim
          </h2>

          <p className="text-lg text-slate-300 leading-8 mb-6">
            Olá, me chamo Eduardo Bispo, sou aluno do Sesi petrolina,
            atualmente cursando desenvolvimento de sistemas pelo Senai-PE.
          </p>

          <p>
            JAVA BACKEND
          </p>

          <button className="bg-blue-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold text-xl">
            Ver Projetos
          </button>
        </div>
    
        <div className="flex justify-center">
          <Image
            src="/logo.jpg"
            width={400}
            height={400}
            alt="Foto do Eduardo"   
            className="rounded-2xl shadow-2xl object-cover"
          />
        </div>

      </div>
    </section>
  );
}
