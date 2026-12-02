import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function FormPage() {
  const { code } = useParams<{ code: string }>();
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!code) return;

    const p  = 'workspace-form-builder';
    const t  = Math.floor(Date.now() / 3e5);      // cache-buster (5 min buckets)
    const U  = window.location.origin;            // https://adflow.ovh
    const JS = '/workspace-form-builder-build/workspace-form-builder.js';
    const CSS= '/workspace-form-builder-build/style.css';
    const apiBaseUrl = `${U}/backend`;

    // Optional: check form exists (nice 404 instead of blank page)
    fetch(`${apiBaseUrl}/api/site-forms/builder/${code}`, { method: 'HEAD' })
      .then(r => setNotFound(!r.ok))
      .catch(() => setNotFound(true));

    // Clean old tags on client-side navigations
    document.getElementById(`${p}-main-script`)?.remove();
    document.getElementById(`${p}-style`)?.remove();

    // Inject widget JS (URL params carry config)
    const s = document.createElement('script');
    s.async = false;
    s.id = `${p}-main-script`;
    s.src =
      `${U}${JS}?c=${encodeURIComponent(code)}&t=${t}` +
      `&b=${encodeURIComponent(apiBaseUrl)}&cn=${encodeURIComponent('Adflow')}` +
      `&o=${encodeURIComponent(JSON.stringify({ isSubmittable: true }))}`;
    document.body.appendChild(s);

    // Inject CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${U}${CSS}?t=${t}`;
    link.id = `${p}-style`;
    document.head.appendChild(link);
  }, [code]);

  if (!code)    return <div style={{padding:24}}>Form code missing.</div>;
  if (notFound) return <div style={{padding:24}}>Form not found.</div>;

  // Widget mounts here automatically
  return <div className="workspace-form-builder-mount-container" style={{
      minHeight: '75vh',
      display: 'flex',
      justifyContent: 'center', 
      alignItems: 'center',   
    }} />;
}

