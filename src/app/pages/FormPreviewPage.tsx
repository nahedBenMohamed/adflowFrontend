import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function FormPreviewPage() {
  const sp = new URLSearchParams(useLocation().search);
  const code  = sp.get('code');                 // required
  const cn    = sp.get('cn') ?? 'Adflow';       // brand label (optional)
  const su    = sp.get('su') ?? window.location.origin; // app url (optional)
  const baUrl = sp.get('baUrl');                // encoded API base from your builder

  useEffect(() => {
    if (!code) return;

    const p  = 'workspace-form-builder';
    const t  = Math.floor(Date.now() / 3e5);          // cache-buster (5min)
    const U  = window.location.origin;                // https://adflow.ovh
    const JS = '/workspace-form-builder-build/workspace-form-builder.js';
    const CSS= '/workspace-form-builder-build/style.css';
    const apiBaseUrl = baUrl ? decodeURIComponent(baUrl) : `${U}/backend`;

    // clean if user navigates in-app
    document.getElementById(`${p}-main-script`)?.remove();
    document.getElementById(`${p}-style`)?.remove();

    // inject widget JS (it will mount into the container below)
    const s = document.createElement('script');
    s.async = false;
    s.id = `${p}-main-script`;
    s.src =
      `${U}${JS}?c=${encodeURIComponent(code)}&t=${t}` +
      `&b=${encodeURIComponent(apiBaseUrl)}&cn=${encodeURIComponent(cn)}` +
      `&o=${encodeURIComponent(JSON.stringify({ isSubmittable: false, appUrl: su }))}`;
    document.body.appendChild(s);

    // inject CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${U}${CSS}?t=${t}`;
    link.id = `${p}-style`;
    document.head.appendChild(link);
  }, [code, cn, su, baUrl]);

  return (
    <div className="workspace-form-builder-mount-container form-preview-hide-scrollbars" style={{
    display: 'flex',
    justifyContent: 'center', 
    alignItems: 'center',
    minHeight: '75vh',  
  }} />
  );
}
