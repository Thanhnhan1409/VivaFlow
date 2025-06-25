import { JSX } from "@ionic/core";
import { IonSearchbar } from "@ionic/react";
import { HTMLAttributes, forwardRef } from "react";

type IonSearchbarProps = JSX.IonSearchbar &
  Omit<HTMLAttributes<HTMLIonSearchbarElement>, "style">;

const CustomSearchInput = forwardRef<HTMLIonSearchbarElement, IonSearchbarProps>(
  (props, ref) => {
    return (
      <IonSearchbar
        {...props}
        ref={ref}
        className={`custom-search-input ${props.className ?? ""}`.trim()}
      />
    );
  }
);

export default CustomSearchInput;