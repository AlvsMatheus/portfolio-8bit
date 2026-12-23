import { arrows } from "../../constants/index"
import { useTheme } from "../../contexts/ThemeContext"
import { useTranslation } from "react-i18next"

const BtnContact = ({ onClick }) => {
  const { is8Bit } = useTheme()
  const { t } = useTranslation();
  
  return (
    <button onClick={onClick}>
      <div className="cta-button group">
        <div className="bg-circle"/>
        <p className={`text-white font-extrabold text-shadow-gray-950 z-10 relative me-15 group-hover:text-emerald-200 ${!is8Bit ? "uppercase" : ""}`}>
          {t("contact.button")}
        </p>
        <img src={arrows.right} width={40} height={15} alt="arrow right" className="z-10 wobble" />
      </div>
    </button>
  )
}

export default BtnContact
