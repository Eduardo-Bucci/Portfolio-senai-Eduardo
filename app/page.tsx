import NavBar from "./components/Navbar";
import Projetos from "./projetos/page";
import Sobre from "./sobre/page";
import Contatos from "./contatos/page";


export default function Home() {
  return (
   <div>
    <NavBar />
    <Sobre />
    <Projetos/>
    <Contatos/>
   </div>
  );
}
