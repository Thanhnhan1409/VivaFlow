import { IonIcon, IonImg, IonLabel } from '@ionic/react'
import { RoseAlbum } from '../../assets'
import { playCircle } from 'ionicons/icons'

function RecommendationCard() {
  return (
    <div className="relative w-24">
      <img src={RoseAlbum} className="w-22 h-22 rounded-xl" />
      <div>
        <IonIcon icon={playCircle} color="primary" className="absolute top-15 right-2 text-xl" />
        <div className="flex flex-col justify-center mt-2">
          <IonLabel className="truncate">Number onekkkkkkkkkkkkkkkkkkk</IonLabel>
          <IonLabel className="text-sm text-[#9b9b9b] truncate">Roses</IonLabel>
        </div>
      </div>
    </div>
  )
}

export default RecommendationCard;
