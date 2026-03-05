import { useEffect } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

const SESSION_KEY = 'entry_recaptcha_v3_checked';

const EntryCaptchaGate = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();

  useEffect(() => {
    const verifyEntry = async () => {
      if (!executeRecaptcha) {
        return;
      }

      const alreadyChecked = sessionStorage.getItem(SESSION_KEY) === 'true';
      if (alreadyChecked) {
        return;
      }

      try {
        const token = await executeRecaptcha('website_entry');
        if (!token) {
          return;
        }

        sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        return;
      }
    };

    verifyEntry();
  }, [executeRecaptcha]);

  return null;
};

export default EntryCaptchaGate;