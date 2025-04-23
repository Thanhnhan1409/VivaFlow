import { JSX } from "@ionic/core"
import { IonSearchbar } from "@ionic/react"
import { HTMLAttributes } from "react"

type IonInputProps = JSX.IonSearchbar  &
    Omit<HTMLAttributes<HTMLIonSearchbarElement>, "styles">

function CustomSearchInput(props: IonInputProps) {
  return (
    <IonSearchbar {...props} className={`custom-search-input ${props.className}`}/>
  )
}

export default CustomSearchInput
