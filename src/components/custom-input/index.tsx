import { IonInput } from '@ionic/react'
import { HTMLAttributes, forwardRef } from 'react'
import { JSX } from "@ionic/core"
import "./style.scss"

type IonInputProps = JSX.IonInput &
    Omit<HTMLAttributes<HTMLIonInputElement>, "styles">

const CustomIonInput = forwardRef<HTMLIonInputElement, IonInputProps>(
  function (props, ref) {
      const { className } = props

      return (
          <IonInput
              {...props}
              className={`custom-ion-input ${className}`}
              ref={ref}
          />
      )
  }
)

export default CustomIonInput
