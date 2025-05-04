import { useState } from 'react';
import Logo from '../../../assets/icons/logo.svg';
import './style.scss';
import { IonButton, IonButtons } from '@ionic/react';
import CustomIonInput from '../../../components/custom-input';
import { mainColor } from '../../../themes/constants';
import CustomDivider from '../../../components/custom-divider';
import { useHistory } from 'react-router';
import { validateEmail } from '@/utils';

function Register() {
  const history = useHistory();
  const [formData, setFormData] = useState({
    email: '',
    userName: '',
    password: '',
    confirmPassword: ''
  });
  
  const [valid, setValid] = useState<{
    [key: string]: boolean | undefined;
  }>({});
  
  const [isTouched, setIsTouched] = useState(false);
  
  const handleClick = () => {
    history.push("/login")
  }
  const onSubmit = () => {
    history.push('/home');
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
      case 'userName':
        isValid = value === '' ? undefined : value.trim().length >= 3;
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
    <div className="container login-container">
      <div className="overlay"></div>
      <div className="login-form flex flex-col h-full justify-center">
        <div className="flex flex-col items-center gap-2 mb-10">
          <img src={Logo} alt="VivaFlow" />
          <div className="text-xl font-bold text-white">Sign up to VivaFlow</div>
        </div>
        <form className="login-form flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <CustomIonInput
              label="Email"
              type="email"
              errorText="Invalid email"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'email')}
              className={`${valid.email && 'ion-valid'} ${valid.email === false && 'ion-invalid'} ${isTouched && 'ion-touched'}`}
            />
            <CustomIonInput
              label="User name"
              errorText="Invalid username"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'userName')}
              className={`${valid.userName && 'ion-valid'} ${valid.userName === false && 'ion-invalid'} ${isTouched && 'ion-touched'}`}
            />
            <CustomIonInput
              label="Password"
              type="password"
              errorText="Password must be at least 8 characters"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'password')}
              className={`${valid.password && 'ion-valid'} ${valid.password === false && 'ion-invalid'} ${isTouched && 'ion-touched'}`}
            />
            <CustomIonInput
              label="Confirm Password"
              type="password"
              errorText="Password does not match"
              labelPlacement="floating"
              onIonInput={(e) => handleInput(e, 'confirmPassword')}
              className={`${valid.confirmPassword && 'ion-valid'} ${valid.confirmPassword === false && 'ion-invalid'} ${isTouched && 'ion-touched'}`}
            />
          </div>
          <div className="flex flex-col gap-3 justify-center">
            <IonButtons slot="start" onClick={onSubmit}>
              <IonButton color={mainColor} className="w-full py-2 bg-[#892FE0] text-white rounded-xl" expand="block">Sign up</IonButton>
            </IonButtons>
            <CustomDivider />
            <IonButtons slot="start">
              <IonButton className="w-full py-2 bg-white text-[#892FE0] rounded-xl" expand="block">
                <span className="text-md">Sign in with Google</span>
              </IonButton>
            </IonButtons>
            <div className="text-white text-center">
              Already have an account? <span onClick={handleClick} className="text-[#892FE0]">Sign in</span>
            </div>
          </div>
          
        </form>
      </div>  
    </div>
  );
}

export default Register;