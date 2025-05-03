import React from 'react';

import './Login.scss';
import { IonButton, IonButtons, IonIcon } from '@ionic/react';
import CustomIonInput from '../../../components/custom-input';
import { mainColor } from '../../../themes/constants';
import CustomDivider from '../../../components/custom-divider';
import { useHistory } from 'react-router';
import { logoGoogle } from 'ionicons/icons';
import { LogoIcon } from '../../../assets';

function Login() {
  const history = useHistory();
  const handleClick = () => {
    history.push('/register');
  }
  const onSubmit = async () => {
    history.push('/home');
    try {
    } catch (error) {
      console.log(error);
    }
  } 
  return (
    <div className="container login-container">
      {/* <img src={bgAuth} alt="Background" className="bg-image" /> */}
      <div className="overlay"></div>
      <div className="login-form flex flex-col h-full justify-center">
        <div className="flex flex-col items-center gap-2 mb-20">
          <img src={LogoIcon} alt="VivaFlow" />
          <div className="text-xl font-bold text-white">Sign in to VivaFlow</div>
        </div>
        <form className="login-form flex flex-col gap-8">
          <div className='flex flex-col gap-4'>
            <CustomIonInput placeholder="Input your email" />
            <CustomIonInput placeholder="Input your password" />
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <IonButtons slot="start" onClick={onSubmit}>
              <IonButton color={mainColor} className="w-full py-2 bg-[#892FE0] text-white rounded-xl" expand="block">Sign in</IonButton>
            </IonButtons>
            <CustomDivider />
            <IonButtons slot="start">
              <IonButton className="w-full py-2 bg-white text-[#892FE0] rounded-xl" expand="block">
                <IonIcon icon={logoGoogle} slot="start" />
                <span className="text-md">Sign in with Google</span>
              </IonButton>
            </IonButtons>
            <div className="text-white text-center">
              Don't have an account? <span onClick={handleClick} className="text-[#892FE0]">Sign up</span>
            </div>
          </div>
        </form>
      </div>  
    </div>
  );
}

export default Login;