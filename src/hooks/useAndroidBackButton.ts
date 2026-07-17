import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';

export function useAndroidBackButton() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathnameRef = useRef(location.pathname);

  // Keep the ref updated with the latest pathname without triggering re-renders of the event listener setup
  useEffect(() => {
    pathnameRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    // Only run on native Android to avoid breaking browser behavior or running on iOS unnecessarily
    if (Capacitor.getPlatform() !== 'android') {
      return;
    }

    let isListenerActive = true;

    const addListenerAsync = async () => {
      const listener = await App.addListener('backButton', () => {
        if (!isListenerActive) return;
        
        // If we are not on the root route, navigate back
        if (pathnameRef.current !== '/') {
          navigate(-1);
        }
        // If we are on the root route ('/'), we do nothing.
        // This overrides the default Capacitor behavior which would otherwise exit the app,
        // thus keeping the user on the frozen home screen as requested.
      });

      return listener;
    };

    const listenerPromise = addListenerAsync();

    return () => {
      isListenerActive = false;
      listenerPromise.then(listener => {
        listener.remove();
      });
    };
  }, [navigate]);
}
