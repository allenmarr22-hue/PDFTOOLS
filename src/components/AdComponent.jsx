import React, { useEffect } from 'react';

const AdComponent = ({ adSlot, adFormat = 'auto', fullWidthResponsive = true, style = {} }) => {
  useEffect(() => {
    try {
      // Intentar cargar el anuncio si window.adsbygoogle existe
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (e) {
      console.error('Error al cargar AdSense:', e);
    }
  }, []);

  // CLIENT_ID: ca-pub-5805489416222050
  const ADSENSE_CLIENT_ID = 'ca-pub-5805489416222050'; 

  return (
    <div style={{ overflow: 'hidden', margin: '10px 0', ...style }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive.toString()}
      />
    </div>
  );
};

export default AdComponent;
