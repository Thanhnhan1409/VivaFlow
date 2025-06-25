import { useRef, useState } from 'react';
import Logo from '../../../assets/icons/logo.svg';
import './style.scss';
import { IonAlert, IonButton, IonButtons, IonContent, IonInput } from '@ionic/react';
import { mainColor } from '../../../themes/constants';
import { useHistory } from 'react-router';
import { validateEmail } from '@/utils';
import { useLoadingCommonStore } from '@/store/loading.store';
import { apiLogin, apiRegister } from '@/api';
import { ValidateType } from '@/entities';
import { RegisterDto } from '@/api/req.dto';
import { useAuthStore } from '@/store/auth.store';

function Register() {
  const history = useHistory();
  const { setIsLoading } = useLoadingCommonStore();
  const { setToken } = useAuthStore();
  
  const [valid, setValid] = useState<Record<ValidateType, boolean | undefined>>({
    email: undefined,
    username: undefined,
    firstName: undefined,
    lastName: undefined,
    password: undefined,
    confirmPassword: undefined
  });
  const [isTouched, setIsTouched] = useState(false);
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [formData, setFormData] = useState<RegisterDto>(
    {
      email: '',
      firstName: '',
      lastName: '',
      username: '',
      password: '',
      confirmPassword: ''
    }
  );

  const emailRef = useRef<HTMLIonInputElement>(null);
  const firstNameRef = useRef<HTMLIonInputElement>(null);
  const lastNameRef = useRef<HTMLIonInputElement>(null);
  const usernameRef = useRef<HTMLIonInputElement>(null);
  const passwordRef = useRef<HTMLIonInputElement>(null);
  const confirmPasswordRef = useRef<HTMLIonInputElement>(null);

  const getInputClass = (field: ValidateType) =>
    `${valid[field] ? 'ion-valid' : valid[field] === false ? 'ion-invalid' : ''} ${isTouched ? 'ion-touched' : ''}`;
  
  const handleClick = () => {
    history.push("/login")
  }

  const dismissKeyboard = () => {
    emailRef.current?.getInputElement().then(i => i.blur());
    firstNameRef.current?.getInputElement().then(i => i.blur());
    lastNameRef.current?.getInputElement().then(i => i.blur());
    usernameRef.current?.getInputElement().then(i => i.blur());
    passwordRef.current?.getInputElement().then(i => i.blur());
    confirmPasswordRef.current?.getInputElement().then(i => i.blur());
  }
  const onSubmit = async () => {
    try {
      dismissKeyboard();
      setIsLoading(true);
      const hasInvalid = Object.entries(valid).some(([_, value]) => value === false || value === undefined);
      if (hasInvalid) {
        setIsTouched(true);
        const fields: ValidateType[] = ['email', 'username', 'firstName', 'lastName', 'password'];
        setValid(prev => {
          const updated = { ...prev };
          fields.forEach(field => {
        if (!formData[field]) updated[field] = false;
          });
          return updated;
        });
        return;
      }
      await apiRegister(formData);
      const res = await apiLogin(formData);
      setToken(res.accessToken);
      console.log('res', res);
      history.push('/pick-artists');
    } catch (error) {
      console.log(error);
      setIsOpenAlert(true);
    } finally {
      setIsLoading(false);
    }
  }
  
  const handleInput = (event: CustomEvent, field: string) => {
    const value = (event.target as HTMLInputElement).value;
    setFormData(prev => ({ ...prev, [field]: value }));
    setIsTouched(true);
  
    let isValid: boolean | undefined;
  
    switch (field) {
      case 'email':
        isValid = value === '' ? undefined : validateEmail(value) !== null;
        break;
      case 'username':
        isValid = value === '' ? undefined : value.trim().length >= 3;
        break;
      case 'firstName':
      case 'lastName':
        isValid = value === '' ? undefined : value.trim().length >= 1;
        break;
      case 'password':
        isValid = value === '' ? undefined : value.length >= 8;
        break;
      case 'confirmPassword':
        isValid = value !== '' && value !== formData.password ? undefined : true;
        break;
      default:
        break;
    }
  
    setValid(prev => ({ ...prev, [field]: isValid }));
  };
  return (
    <IonContent className="login-container">
      <div className="container login-container overflow-y-auto">
      <div className="overlay"></div>
        <div className="flex flex-col items-center gap-2 mb-10 mt-34 relative z-900">
          <img src={Logo} alt="VivaFlow" className="object-cover" />
          <div className="text-xl font-bold text-white">Sign up to VivaFlow</div>
        </div>
        <form className="login-form flex flex-col gap-8 mt-20">
          <div className="flex flex-col gap-4">
            <IonInput
              ref={emailRef}
              label="Email"
              type="email"
              errorText="Invalid email"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'email')}
              className={getInputClass('email')}
            />
            <IonInput
              ref={firstNameRef}
              label="First name"
              errorText="Invalid first name"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'firstName')}
              className={getInputClass('firstName')}
            />
            <IonInput
              ref={lastNameRef}
              label="Last name"
              errorText="Invalid last name"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'lastName')}
              className={getInputClass('lastName')}
            />
            <IonInput
              ref={usernameRef}
              label="User name"
              errorText="Invalid username"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'username')}
              className={getInputClass('username')}
            />
            <IonInput
              ref={passwordRef}
              label="Password"
              type="password"
              errorText="Password must be at least 8 characters"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'password')}
              className={getInputClass('password')}
            />
            <IonInput
              ref={confirmPasswordRef}
              label="Confirm Password"
              type="password"
              errorText="Password does not match"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'confirmPassword')}
              className={getInputClass('confirmPassword')}
            />
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <IonButtons slot="start" onClick={onSubmit}>
              <IonButton color={mainColor} className="w-full py-2 bg-[#892FE0] text-white rounded-xl" expand="block">Sign up</IonButton>
            </IonButtons>
            {/* <CustomDivider />
            <IonButtons slot="start">
              <IonButton className="w-full py-2 bg-white text-[#892FE0] rounded-xl" expand="block">
                <span className="text-md">Sign in with Google</span>
              </IonButton>
            </IonButtons> */}
            <div className="text-white text-center mt-2">
              Already have an account? <span onClick={handleClick} className="text-[#892FE0]">Sign in</span>
            </div>
          </div>
        </form>
      </div>
      <IonAlert
        isOpen={isOpenAlert}
        header="Register failed"
        message="Someting is wrong, please try again"
        buttons={['Ok']}
        onDidDismiss={() => setIsOpenAlert(false)}
      ></IonAlert>
    </IonContent>
  );
}

export default Register;