import { IonAvatar, IonButton, IonButtons, IonContent, IonInput, IonModal } from '@ionic/react'
import { forwardRef } from 'react'
import { User } from '../../../entities';
import './EditProfile.scss'
import { RoseAlbum } from '@/assets';

interface IProps {
  isShow?: boolean;
  user?: User;
}

const EditProfileModal = forwardRef<HTMLIonModalElement, IProps>(({user}, ref) => {
  const confirm = () => {
    (ref as any)?.current?.dismiss();
  };

  const onWillDismiss = () => {
    // Optional logic when dismissing
    (ref as any)?.current?.dismiss();
  };
  const onchangeAvatar = () => {
    // Logic to change avatar
  }
  return (
    <IonModal ref={ref} trigger="edit-profile" onWillDismiss={onWillDismiss}>
      <IonContent>
        <div className="bg-image w-full h-full pt-30">
          <div className="flex items-center gap-4 flex-col">
            <IonAvatar className="w-[100px] h-auto mx-auto">
              <img src={user?.avatarImageUrl || RoseAlbum} alt="user" />
            </IonAvatar>
            <IonButton shape="round" color={"medium"} onClick={onchangeAvatar}>
              Change avatar
            </IonButton>
          </div>
          <div className="px-4 py-10 flex flex-col gap-4">
            <IonInput className="text-[#fff]" label="Full Name" value={user?.fullname} />
            <IonInput label="Email" value={user?.email} />
          </div>
          <div className="px-4 py-10 flex items-center gap-4">
            <IonButton onClick={onWillDismiss} shape="round" color={"light"} className="flex-1">
              Cancel
            </IonButton>
            <IonButton onClick={confirm} shape="round" expand="block" className="flex-1">
              Save
            </IonButton>

          </div>
        </div>
      </IonContent>
    </IonModal>
  )
});

export default EditProfileModal;
