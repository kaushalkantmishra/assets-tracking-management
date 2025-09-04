import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AutoLogout = ({ children, timeout = 30 * 60 * 1000 }) => {
  const navigate = useNavigate();
  const timerRef = useRef();

  const clearAllStorage = () => {
    localStorage.clear();
    sessionStorage.clear();
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date(0).toUTCString() + ";path=/");
    });
  };

  const logout = () => {
    clearAllStorage();
    navigate('/');
  };

  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(logout, timeout);
  };

  const activityEvents = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];

  useEffect(() => {
    resetTimer();
    const handleActivity = () => resetTimer();

    activityEvents.forEach(event =>
      window.addEventListener(event, handleActivity)
    );

    return () => {
      activityEvents.forEach(event =>
        window.removeEventListener(event, handleActivity)
      );
      clearTimeout(timerRef.current);
    };
  }, []);

  return children;
};

export default AutoLogout;
