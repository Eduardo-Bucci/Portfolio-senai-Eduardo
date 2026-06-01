

export default function Projetos(){

    const projetos = [
        {
            id:1,
            titulo:"Calculadora",
            descricao:"Calculadora simples Adição/Subtração/Multiplicação/Divisão",
        },

        {
            id:2,
            titulo:"CRUD de Produtos",
            descricao:"CRUD simples de produtos"
        },

        {
            id:3,
            titulo:"Tela simples de cadastro",
            descricao:"Tela de cadastrado integrado com MySQL - modelo MVC"
        }
    ]

    return(
        <>
        <section id="projetos" 
        className="min-h-screen bg-slate-900 text-white py-20 px-8">
            
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold text-center mb-12">
                    Meus Projetos 
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projetos.map((projeto) => (
                        <div key={projeto.id}
                        className="bg-zinc-700 rounded-l-xl overflow-hidden shadow-lg hover:scale-105 transition delay-50 ease-in-out">

                            <div className="p-6">    
                                <h3 className="text-2xl font-semibold mb-3 text-center">
                                    {projeto.titulo}
                                </h3>
                            </div>

                            <p className="text-slate-200 text-center mb-3">
                                {projeto.descricao}
                            </p>

                            <button className="ml-[18.5vh] mb-2 p-1 hover:cursor-pointer bg-blue-600 hover:bg-indigo-700 rounded-4xl">
                                Ver Projetos
                            </button>

                        </div>
                    ))}
                </div>
            </div>
        </section>
        </>
    )
}