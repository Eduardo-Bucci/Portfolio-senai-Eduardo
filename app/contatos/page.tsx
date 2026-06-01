import { FaGithub, FaEnvelope, FaLink, FaLinkedin } from "react-icons/fa"

export default function Contatos() {


    return(
        <>
        <section id="contato"
        className="min-h-screen bg-slate-700 text-white flex items-center justify-center px-8">
            
            <div className="text-center">
                <h2 className="text-4xl font-bold mb-10">
                    Contato
                </h2>

                <p className="text-2xl mb-10">
                    Vamos conversas sobre tecnologias, projetos e oportunidades...
                </p>

                <div className="mt-10 flex flex-col gap-6 p-10 text-3xl">
                    <a href="https://linkedin.com" target="_blank" className="rounded-t-2xl">
                        LinkedIn
                        <FaLinkedin className="mr-5"/>
                    </a>

                    <a href="https://github.com/Eduardo-Bucci" target="_blank" className="rounded-2xl">
                        GitHub
                        <FaGithub/>
                    </a>    

                    <a href="eduardobispobucci@gmail.com" target="_blank" className="rounded-b-2xl  ">
                        E-mail
                        <FaEnvelope className="mr-5"/>
                    </a>
                </div>

            </div>
        </section>
        </>
    )
}