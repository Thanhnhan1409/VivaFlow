import { useEffect, useRef, useState } from 'react';
import './Login.scss';
import { IonAlert, IonButton, IonButtons, IonInput } from '@ionic/react';
// import CustomIonInput from '../../../components/custom-input';
import { mainColor } from '@/themes/constants';
import { useHistory } from 'react-router';
import { LogoIcon } from '@/assets';
import { apiLogin } from '@/api';
import { LoginDto } from '@/api/req.dto';
import { validateEmail } from '@/utils';
import { ValidateType } from '@/entities';
import { useAuthStore } from '@/store/auth.store';
import { useLoadingCommonStore } from '@/store/loading.store';

function Login() {
  const history = useHistory();
  const [isTouched, setIsTouched] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState<boolean>();
  const [isValidPass, setIsValidPass] = useState<boolean>();
  const [loginData, setLoginData] = useState<LoginDto>({
    email: '',
    password: ''
  });
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const emailInputRef = useRef<HTMLIonInputElement>(null);
  const passwordInputRef = useRef<HTMLIonInputElement>(null);

  const { setIsLoading } = useLoadingCommonStore();

  const { setToken } = useAuthStore();

  const handleClick = () => {
    history.push('/register');
  }
    const dismissKeyboard = () => {
    emailInputRef.current?.getInputElement().then((input) => input.blur());
    passwordInputRef.current?.getInputElement().then((input) => input.blur());
  };

  const onSubmit = async () => {
    try {
      dismissKeyboard();
      setIsLoading(true);
      if (!isValidEmail || !isValidPass || !loginData.email || !loginData.password) {
        setIsTouched(true);
        if (!loginData.email) setIsValidEmail(false);
        if (!loginData.password) setIsValidPass(false);
        return;
      };
      const res = await apiLogin(loginData);
      setToken(res.accessToken);
      if(res.firstLogin) {
        history.push('/pick-artists');
      } else history.push('/home');
    } catch (error) {
      console.log(error);
      setIsOpenAlert(true);
    } finally {
      setIsLoading(false);
    }
  }

  const handleInputBlur = (
    event: Event,
    field: ValidateType
  ) => {
    const value = (event.target as HTMLInputElement).value;
    setLoginData(prev => ({ ...prev, [field]: value }));
    setIsTouched(true);
  
    if (value === '') {
      if (field === 'email') {
      setIsValidEmail(undefined);
      } else {
      setIsValidPass(undefined);
      }
      return;
    }
    setIsValidPass(true);
  
    if (field === 'email') {
      setIsValidEmail(validateEmail(value) !== null);
    }
  };
  useEffect(() => {
    document.getElementById('modalSong')?.style.setProperty('visibility', 'hidden');
  }, [])
  return (
    <div className="container login-container">
      <div className="overlay"></div>
      <div className="login-form flex flex-col h-full justify-center">
        <div className="flex flex-col items-center gap-2 mb-20">
          <img src={LogoIcon} alt="VivaFlow" className="object-cover" />
          <div className="text-xl font-bold text-white">Sign in to VivaFlow</div>
        </div>
        <form className="login-form flex flex-col gap-8">
          <div className='flex flex-col gap-4'>
            <IonInput
              ref={emailInputRef}
              label="Email"
              type="email"
              errorText="Invalid email"
              labelPlacement="floating"
              onIonInput={(event) => handleInputBlur(event, 'email')}
              className={`${isValidEmail && 'ion-valid'} ${isValidEmail === false && 'ion-invalid'} ${isTouched && 'ion-touched'} auth-input`}
            />
            <IonInput
              ref={passwordInputRef}
              label="Password"
              type="password"
              errorText="Password must not be empty"
              labelPlacement="floating"
              onIonInput={(event) => handleInputBlur(event, 'password')}
              className={`${isValidPass && 'ion-valid'} ${isValidPass === false && 'ion-invalid'} ${isTouched && 'ion-touched'} auth-input border-b-white`}
            />
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <IonButtons slot="start" onClick={onSubmit}>
              <IonButton color={mainColor} className="w-full py-2 bg-[#892FE0] text-white rounded-xl" expand="block">Sign in</IonButton>
            </IonButtons>
            {/* <CustomDivider />
            <IonButtons slot="start">
              <IonButton className="w-full py-2 bg-white text-[#892FE0] rounded-xl" expand="block">
                <IonIcon icon={logoGoogle} slot="start" />
                <span className="text-md">Sign in with Google</span>
              </IonButton>
            </IonButtons> */}
            <div className="text-white text-center mt-2">
              Don't have an account? <span onClick={handleClick} className="text-[#892FE0]">Sign up</span>
            </div>
          </div>
        </form>
      </div>
      <IonAlert
        isOpen={isOpenAlert}
        header="Login failed"
        message="Email or password is incorrect"
        buttons={['Ok']}
        onDidDismiss={() => setIsOpenAlert(false)}
      ></IonAlert>
    </div>
  );
}

export default Login;