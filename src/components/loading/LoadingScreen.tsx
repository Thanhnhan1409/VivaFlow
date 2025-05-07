import type React from "react"
import {
  IonSpinner,
} from "@ionic/react"
import "./LoadingScreen.scss"

const LoadingScreen: React.FC = () => {
  return (
    <div className="loading-overlay">
      <div className="spinner-container">
        <IonSpinner name="lines" color="primary" />
      </div>
    </div>
  )
}

export default LoadingScreen
