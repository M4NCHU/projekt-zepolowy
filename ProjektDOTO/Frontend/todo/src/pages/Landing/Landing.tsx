import { FC } from "react";
import Obszar from "../../assets/images/Obszar_roboczy.png";

interface LandingProps {}

const Landing: FC<LandingProps> = ({}) => {
  return (
    <div className="flex flex-col ">
      <section className="welcome-screen flex flex-col justify-center items-center lg:flex-row gap-4 lg:gap-0 h-screen">
        <div className="w-full lg:w-1/2 px-2 md:px-8 lg:px-20 flex container justify-center flex-col gap-4 text-white ">
          <h1 className="text-white text-4xl lg:text-6xl font-bold mb-4">
            To-Do
          </h1>
          <p className="mb-4 text-base lg:text-lg">
            to intuicyjne narzędzie do zarządzania zadaniami, które pomoże Ci
            utrzymać porządek w pracy i życiu osobistym. Dzięki To-Do
            możesz:test
          </p>

          <ul className="mb-6 lg:text-lg">
            <li>- Tworzyć i zarządzać zadaniami Śledzić postępy w zadaniach</li>
            <li>- Ustawiać terminy</li>
            <li>- Przypisywać zadania innym osobom - Komentować zadania</li>
          </ul>

          <button className="px-4 py-2 border-2 border-white hover:bg-white hover:text-black transition duration-150 ease-in-out rounded-lg">
            Wypróbuj Teraz
          </button>
        </div>
        <div className="w-full lg:w-1/2 flex items-center justify-center mt-4 lg:mt-0">
          <div className="px-2 md:px-12">
            <img src={Obszar} alt="" className="rounded-lg" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
