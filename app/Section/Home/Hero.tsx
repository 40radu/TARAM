import Button from "@/app/Components/Navigation/Button/Button"
import Image from "next/image"
import { FaArrowAltCircleDown, FaCalendarAlt } from "react-icons/fa"
import { FaArrowDown } from "react-icons/fa6"


function Hero() {
  return (
    <div className="w-full flex flex-col justify-center items-center px-4 pt-14 gap-6">
      <div className="w-full flex items-center justify-center bg-white px-4 py-3 rounded-full gap-3 shadow-[0_18px_48px_rgba(0,0,0,0.32),0_0_20px_rgba(113,221,174,0.4),0_0_40px_rgba(113,221,174,0.2)] mb-4
      sm:px-8 sm:py-4 sm:w-fit sm:mx-auto
      md:px-10 md:py-5
      
      ">
        <Image alt="logo" src={"/logo.png"} width={40} height={40} className="sm:w-12 sm:h-12
        md:w-14 md:h-14" />
        <p className="text-black text-nowrap font-extrabold text-sm uppercase text-ellipsis w-full overflow-hidden
        sm:text-lg
        md:text-[20px]
        lg:text-2xl
        xl:text-3xl">Créer un site web
          <span className="underline underline-offset-4 decoration-3"> vraiment</span> unique
        </p>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-center
      sm:text-4xl
      md:text-5xl
      lg:text-6xl lg:max-w-3xl">
        Votre
        <span className="text-green"> site</span> doit
        <span className="text-green"> donner envie</span> de
        <span className="text-green"> rester</span>, pas de
        <span className="line-through decoration-black">
          <span className="text-green"> revenir</span> en
          <span className="text-green"> arrière</span>
        </span>.

      </h1>
      <p className="font-medium text-white/80 text-center
      sm:text-lg
      md:text-[20px] md:max-w-lg">
        Design moderne,<br className="sm:hidden" />
        SEO solide, Suivi complet : <br />
        on construit un site qui retient vos visiteurs et vous apporte des résultats.
      </p>
      <div className="w-fit flex flex-col mx-auto gap-4 mt-8
      sm:flex-row">
        <span className="relative">
          <Image alt="click" src={"/click.png"} width={200} height={150} className="absolute top-full -left-12 pointer-events-none"/>
          <Button text="Prendre RDV" variant="default">
            <FaCalendarAlt size={18} />
          </Button>
        </span>
        <Button text="Découvrir nos projects" variant="transparent">
          <FaArrowDown size={20} />
        </Button>

      </div>
    </div>
  )
}

export default Hero