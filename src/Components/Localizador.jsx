import React from 'react';
import { useLocation } from 'react-router';

const Localizador = ({ mainRef }) => {
  const location = useLocation();

  React.useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [location, mainRef]);

  return null;
};

export default Localizador;
