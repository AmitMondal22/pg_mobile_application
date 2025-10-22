import React, { useState, useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import NoInternetScreen from '../../../screens/System/NoInternetScreen/NoInternetScreen';

const NetworkWrapper = ({ children }) => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  const handleRetry = () => {
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
    });
  };

  if (!isConnected) {
    return <NoInternetScreen onRetry={handleRetry} />;
  }

  return children;
};

export default NetworkWrapper;
