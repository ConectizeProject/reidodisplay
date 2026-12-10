import Script from 'next/script'
import { getSite } from '@/lib/catalog'

export function Analytics () {
  const site = getSite()

  return (
    <>
      <Script id='gtm' strategy='afterInteractive'>
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${site.gtm}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${site.ga}`}
        strategy='afterInteractive'
      />
      <Script id='ga' strategy='afterInteractive'>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.ga}');`}
      </Script>
      <Script id='fb-pixel' strategy='afterInteractive'>
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${site.facebookPixel}');
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${site.gtm}`}
          height='0'
          width='0'
          style={{ display: 'none', visibility: 'hidden' }}
          title='gtm'
        />
      </noscript>
    </>
  )
}
