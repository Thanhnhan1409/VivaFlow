import { IonAvatar, IonButton, IonContent, IonInput, IonModal } from '@ionic/react'
import { forwardRef, useRef, useState } from 'react'
import { User } from '../../../entities';
import './EditProfile.scss'
import { UserDefault } from '@/assets';
import { updateProfile } from '@/api';
import { uploadToCloudinary } from '@/utils/upload';
import { useLoadingCommonStore } from '@/store/loading.store';
import { useAuthStore } from '@/store/auth.store';

interface IProps {
  isShow?: boolean;
  user: User;
}

const EditProfileModal = forwardRef<HTMLIonModalElement, IProps>(({user}, ref) => {
  const [updateUser, setUpdateUser] = useState<User>(user);
  const [avatarImageUrl, setAvatarImageUrl] = useState<File | undefined>(); 
  const fileInput = useRef(null);

  const { persistAuth } = useAuthStore()
  const { setIsLoading } = useLoadingCommonStore()

  const confirm = async () => {
    try {
      setIsLoading(true);
      let imageRes;
      if(avatarImageUrl) {
        imageRes = await uploadToCloudinary(avatarImageUrl);
      }
      const res = await updateProfile({...updateUser, avatarImageUrl: imageRes?.url});
      console.log(res);
      persistAuth();
      (ref as any)?.current?.dismiss();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
      setAvatarImageUrl(undefined);
    }
  };

  const onWillDismiss = () => {
    (ref as any)?.current?.dismiss();
    setAvatarImageUrl(undefined);
  };
  const onSelectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setAvatarImageUrl(e.target.files?.[0]);      
  }
  return (
    <IonModal ref={ref} trigger="edit-profile" onWillDismiss={onWillDismiss}>
      <IonContent>
        <div className="bg-image w-full h-full pt-30">
          <div className="flex items-center gap-4 flex-col">
            <IonAvatar className="w-[120px] h-[120px] mx-auto">
              <img
                src={
                  avatarImageUrl ? URL.createObjectURL(avatarImageUrl) 
                  : user?.avatarImageUrl || UserDefault
                }
                alt="user"
                className="w-[120px] h-[120px] object-cover"
              />
            </IonAvatar>
            <input
              ref={fileInput}
              hidden
              type="file"
              accept="image/*"
              onChange={onSelectFile}
              onClick={() => {
                console.log('onClick');
              }}
            />
            <IonButton
              color="primary"
              shape="round"
              onClick={() => {
                // @ts-ignore
                fileInput?.current?.click();
                // setBackgroundOption(BackgroundOptionType.Gradient);
              }}>
              Change avatar
            </IonButton>
          </div>
          <div className="px-4 py-10 flex flex-col gap-4">
            <IonInput
              className="text-[#fff]"
              label="Full Name"
              value={updateUser?.fullname}
              onIonInput={(e) => setUpdateUser((prev) => ({ ...prev, fullname: e.target.value as string }))}
            />
            <IonInput
              label="Email"
              value={updateUser?.email}
              onIonInput={(e) => setUpdateUser((prev) => ({ ...prev, email: e.target.value as string }))}
            />
            <IonInput
              label="Username"
              value={updateUser?.username}
              onIonInput={(e) => setUpdateUser((prev) => ({ ...prev, username: e.target.value as string }))}
            />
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
