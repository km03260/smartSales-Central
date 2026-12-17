import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { Package, Upload, Trash2, Download, QrCode, Plus, X, Server, Save, ArrowLeft, Smartphone, Sparkles, ListChecks, Tag, ToggleLeft } from 'lucide-react';

const COLORS = [
  { value: 'blue',    label: 'Bleu' },
  { value: 'violet',  label: 'Violet' },
  { value: 'emerald', label: 'Émeraude' },
  { value: 'orange',  label: 'Orange' },
  { value: 'pink',    label: 'Rose' },
  { value: 'cyan',    label: 'Cyan' },
];

const ICON_LIBRARY = [
  { label: 'Courbe croissante',  d: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
  { label: 'Sac de courses',     d: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
  { label: 'Chariot',            d: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
  { label: 'Camion / livraison', d: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
  { label: 'Colis / boîte',      d: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
  { label: 'Cube 3D',            d: 'M20 7l-8-4-8 4m16 0v10l-8 4m0 0l-8-4V7m8 4v10' },
  { label: 'Document',           d: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { label: 'Classeur',           d: 'M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2' },
  { label: 'Nuage (cloud)',      d: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
  { label: 'Nuage upload',       d: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' },
  { label: 'Cadenas',            d: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
  { label: 'Bouclier / sécurité',d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  { label: 'Téléphone',          d: 'M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { label: 'Combiné téléphone',  d: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
  { label: 'Bâtiment',           d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { label: 'Utilisateurs',       d: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { label: 'Épingle carte',      d: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z' },
  { label: 'Éclair',             d: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { label: 'Calendrier',         d: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { label: 'Porte-documents',    d: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { label: 'Caisse entrée',      d: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4' },
  { label: 'Rouages / config',   d: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z' },
  { label: 'Scan code-barres',   d: 'M4 4h4v4H4V4zm0 12h4v4H4v-4zM12 4h4v4h-4V4zm0 12h4v4h-4v-4zM20 4h0v4h0V4zm0 12h0v4h0v-4zM8 4v0m0 8h0m8-8h0m0 8v0' },
  { label: 'Graphique barres',   d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
];

export default function AppDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('binaries');
  const [qrPreview, setQrPreview] = useState(false);

  const load = () =>
    api.getApp(id).then((data) => { setApp(data); setLoading(false); }).catch((err) => {
      alert(err.message);
      navigate('/apps');
    });

  useEffect(() => { load(); }, [id]);

  const handleApkUpload = async (file, version, releaseNotes, buildNumber) => {
    if (!file) return;
    setUploading(true);
    try { await api.uploadApk(id, file, version, releaseNotes, buildNumber); await load(); }
    catch (err) { alert(err.message); }
    finally { setUploading(false); }
  };
  const handleApkDelete = async () => {
    if (!confirm('Supprimer l\'APK et le QR code associé ?')) return;
    try { await api.deleteApk(id); await load(); } catch (err) { alert(err.message); }
  };
  const handleBundleUpload = async (file, version) => {
    if (!file) return;
    setUploading(true);
    try { await api.uploadServiceBundle(id, file, version); await load(); }
    catch (err) { alert(err.message); }
    finally { setUploading(false); }
  };
  const handleBundleDelete = async () => {
    if (!confirm('Supprimer le bundle SyncService ?')) return;
    try { await api.deleteServiceBundle(id); await load(); } catch (err) { alert(err.message); }
  };
  const handleAppDelete = async () => {
    if (!confirm(`Supprimer l'application "${app.name}" ?\n\nCela supprimera aussi toutes ses licences, fonctionnalités et plans tarifaires. Action irréversible.`)) return;
    try { await api.deleteApp(id); navigate('/apps'); } catch (err) { alert(err.message); }
  };

  if (loading) return <div className="text-gray-500">Chargement...</div>;
  if (!app) return null;

  return (
    <div>
      {/* Header avec retour + identité + actions */}
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/apps" className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex-shrink-0">
            <ArrowLeft size={18} />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Package size={20} className="text-blue-600 flex-shrink-0" />
              <h1 className="text-xl font-bold text-gray-900 truncate">{app.name}</h1>
              <span className="text-xs font-mono px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{app.code}</span>
              {app.slug && <span className="text-xs font-mono px-2 py-0.5 bg-blue-50 text-blue-600 rounded">/apps/{app.slug}</span>}
              {!app.isActive && <span className="text-xs font-medium px-2 py-0.5 bg-orange-50 text-orange-700 rounded">Désactivée</span>}
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              {app.totalLicenses ?? 0} licence(s) · {app.features?.length ?? 0} fonctionnalité(s) · {app.pricingPlans?.length ?? 0} plan(s)
            </p>
          </div>
        </div>
        <button onClick={handleAppDelete}
          className="flex items-center gap-1 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <Trash2 size={16} /> Supprimer
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6 overflow-x-auto">
        <nav className="flex gap-1 min-w-max" aria-label="Onglets">
          <TabButton active={activeTab === 'binaries'} onClick={() => setActiveTab('binaries')} icon={<Smartphone size={16} />}>
            APK &amp; bundle
          </TabButton>
          <TabButton active={activeTab === 'identity'} onClick={() => setActiveTab('identity')} icon={<Sparkles size={16} />}>
            Identité &amp; description
          </TabButton>
          <TabButton active={activeTab === 'features'} onClick={() => setActiveTab('features')} icon={<ListChecks size={16} />}>
            Fonctionnalités <span className="ml-1 text-xs text-gray-400">{app.features?.length ?? 0}</span>
          </TabButton>
          <TabButton active={activeTab === 'options'} onClick={() => setActiveTab('options')} icon={<ToggleLeft size={16} />}>
            Options de licence <span className="ml-1 text-xs text-gray-400">{app.options?.length ?? 0}</span>
          </TabButton>
          <TabButton active={activeTab === 'pricing'} onClick={() => setActiveTab('pricing')} icon={<Tag size={16} />}>
            Plans tarifaires <span className="ml-1 text-xs text-gray-400">{app.pricingPlans?.length ?? 0}</span>
          </TabButton>
        </nav>
      </div>

      {/* Tab content */}
      {activeTab === 'binaries' && (
        <AppTab
          app={app}
          uploading={uploading}
          onUploadApk={handleApkUpload}
          onDeleteApk={handleApkDelete}
          onShowQr={() => setQrPreview(true)}
          onUploadBundle={handleBundleUpload}
          onDeleteBundle={handleBundleDelete}
        />
      )}
      {activeTab === 'identity' && <AppMetaEditor app={app} onReload={load} />}
      {activeTab === 'features' && <FeaturesEditor app={app} onReload={load} />}
      {activeTab === 'options' && <OptionsEditor app={app} onReload={load} />}
      {activeTab === 'pricing' && <PlansEditor app={app} onReload={load} />}

      {qrPreview && <QrModal app={app} onClose={() => setQrPreview(false)} />}
    </div>
  );
}

function TabButton({ active, onClick, icon, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
        active
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

// ─── Onglet Application : APK + service bundle ─────────────────────────────

function AppTab({ app, uploading, onUploadApk, onDeleteApk, onShowQr, onUploadBundle, onDeleteBundle }) {
  const fileRef = useRef(null);
  const bundleRef = useRef(null);
  const [version, setVersion] = useState('');
  const [buildNumber, setBuildNumber] = useState('');
  const [releaseNotes, setReleaseNotes] = useState('');
  const [bundleVersion, setBundleVersion] = useState('');
  const hasApk = !!app.apkFileName;
  const hasBundle = !!app.serviceBundlePath;

  const versionMissing = !version.trim();
  const apkUploadDisabled = uploading || versionMissing;

  const triggerUpload = () => {
    if (versionMissing) return;
    fileRef.current?.click();
  };
  const triggerBundleUpload = () => bundleRef.current?.click();
  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onUploadApk(file, version, releaseNotes, buildNumber);
    e.target.value = '';
  };
  const onBundleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onUploadBundle(file, bundleVersion);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* APK Android */}
      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Package size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">APK Android</h2>
        </div>

        {hasApk ? (
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{app.apkFileName}</div>
                  <div className="text-xs text-gray-500">
                    {app.apkVersion && <span>v{app.apkVersion}</span>}
                    {app.apkBuildNumber > 0 && <span> (build {app.apkBuildNumber})</span>}
                    {(app.apkVersion || app.apkBuildNumber > 0) && app.apkUpdatedAt && <span> · </span>}
                    {app.apkUpdatedAt && <span>{new Date(app.apkUpdatedAt).toLocaleDateString()}</span>}
                  </div>
                </div>
                <button onClick={onShowQr} className="p-2 text-gray-600 hover:text-blue-600 hover:bg-white rounded transition-colors" title="Voir le QR code">
                  <QrCode size={18} />
                </button>
                <a href={app.apkUrl} download className="p-2 text-gray-600 hover:text-blue-600 hover:bg-white rounded transition-colors" title="Télécharger">
                  <Download size={18} />
                </a>
                <button onClick={onDeleteApk} className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition-colors" title="Supprimer">
                  <Trash2 size={18} />
                </button>
              </div>
              {app.apkReleaseNotes && (
                <div className="mt-2 pt-2 border-t border-green-200 text-xs text-gray-600 whitespace-pre-line">
                  <span className="font-semibold text-gray-700">Notes de version :</span> {app.apkReleaseNotes}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex gap-2">
                <input type="text" value={version} onChange={(e) => setVersion(e.target.value)}
                  placeholder="Nouvelle version (ex: 1.2.3) — requis"
                  aria-required="true"
                  className={`flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${versionMissing ? 'border-orange-300 bg-orange-50/40' : 'border-gray-200'}`} />
                <input type="number" min="1" value={buildNumber} onChange={(e) => setBuildNumber(e.target.value)}
                  placeholder="versionCode (ex: 122)"
                  title="Build number Android = versionCode dans app.json. Sert de fallback si le string version est identique entre 2 releases."
                  className="w-44 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button onClick={triggerUpload} disabled={apkUploadDisabled}
                  title={versionMissing ? 'Saisissez le numéro de version pour pouvoir remplacer' : ''}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                  <Upload size={16} />
                  {uploading ? 'Upload...' : 'Remplacer'}
                </button>
              </div>
              {versionMissing && (
                <p className="text-xs text-orange-600">Le numéro de version est requis pour publier une nouvelle release (sans, les apps mobiles ne détecteront pas la mise à jour).</p>
              )}
              {app.apkBuildNumber > 0 && (
                <p className="text-xs text-gray-500">Build actuel : <code className="font-mono">{app.apkBuildNumber}</code>. Le nouveau buildNumber doit être strictement supérieur pour que la MAJ soit détectée par fallback.</p>
              )}
              <textarea value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} rows={3}
                placeholder="Notes de version (ce que cette release apporte, une ligne par point)"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y" />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center text-sm text-gray-500">
              Aucun APK uploadé
            </div>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input type="text" value={version} onChange={(e) => setVersion(e.target.value)}
                  placeholder="Version (ex: 1.2.3) — requis"
                  aria-required="true"
                  className={`flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${versionMissing ? 'border-orange-300 bg-orange-50/40' : 'border-gray-200'}`} />
                <input type="number" min="1" value={buildNumber} onChange={(e) => setBuildNumber(e.target.value)}
                  placeholder="versionCode (ex: 122)"
                  title="Build number Android = versionCode dans app.json. Sert de fallback si le string version est identique entre 2 releases."
                  className="w-44 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button onClick={triggerUpload} disabled={apkUploadDisabled}
                  title={versionMissing ? 'Saisissez le numéro de version pour pouvoir uploader' : ''}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                  <Upload size={16} />
                  {uploading ? 'Upload...' : 'Uploader APK'}
                </button>
              </div>
              {versionMissing && (
                <p className="text-xs text-orange-600">Le numéro de version est requis pour que les apps mobiles puissent détecter la mise à jour.</p>
              )}
              <textarea value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} rows={3}
                placeholder="Notes de version (ce que cette release apporte, une ligne par point)"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y" />
            </div>
          </div>
        )}

        <input ref={fileRef} type="file" accept=".apk,application/vnd.android.package-archive" className="hidden" onChange={onFileChange} />
      </section>

      {/* Service Bundle SyncService .NET */}
      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Server size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">SyncService (binaires .NET)</h2>
        </div>

        {hasBundle ? (
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">service-bundle.zip</div>
                <div className="text-xs text-gray-500">
                  {app.serviceBundleVersion && <span>v{app.serviceBundleVersion} · </span>}
                  {app.serviceBundleUpdatedAt && <span>{new Date(app.serviceBundleUpdatedAt).toLocaleDateString()}</span>}
                </div>
              </div>
              <button onClick={onDeleteBundle}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-white rounded transition-colors" title="Supprimer">
                <Trash2 size={18} />
              </button>
            </div>
            <div className="flex gap-2">
              <input type="text" value={bundleVersion} onChange={(e) => setBundleVersion(e.target.value)}
                placeholder="Nouvelle version"
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button onClick={triggerBundleUpload} disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors">
                <Upload size={16} /> {uploading ? 'Upload...' : 'Remplacer'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center text-sm text-gray-500">
              Aucun bundle SyncService. Uploadez le ZIP contenant l'exe + DLLs compilé via <code className="text-xs font-mono bg-gray-100 px-1 rounded">dotnet publish</code>.
            </div>
            <div className="flex gap-2">
              <input type="text" value={bundleVersion} onChange={(e) => setBundleVersion(e.target.value)} placeholder="Version"
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button onClick={triggerBundleUpload} disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">
                <Upload size={16} /> {uploading ? 'Upload...' : 'Uploader ZIP'}
              </button>
            </div>
          </div>
        )}

        <input ref={bundleRef} type="file" accept=".zip" className="hidden" onChange={onBundleChange} />
      </section>
    </div>
  );
}

// ─── Onglets Marketing (séparés) : identité, fonctionnalités, plans ──────

function AppMetaEditor({ app, onReload }) {
  const [form, setForm] = useState({
    name: app.name || '',
    slug: app.slug || '',
    tagline: app.tagline || '',
    description: app.description || '',
    longDescription: app.longDescription || '',
    color: app.color || 'blue',
    iconSvgPath: app.iconSvgPath || '',
    order: app.order ?? 0,
    isActive: !!app.isActive,
  });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try { await api.updateApp(app.id, form); await onReload(); }
    catch (err) { alert(err.message); }
    finally { setSaving(false); }
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="font-semibold text-gray-900 mb-4">Identité &amp; description</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field label="Nom de l'application" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="customSales" />
        <Field label="Slug (URL)" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} placeholder="custom-sales" />
        <Field label="Ordre" type="number" value={form.order} onChange={(v) => setForm({ ...form, order: Number(v) || 0 })} />
        <Field label="Tagline (hero)" value={form.tagline} onChange={(v) => setForm({ ...form, tagline: v })} placeholder="Vos commerciaux prennent commande..." />
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Couleur</label>
          <select value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            {COLORS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <Field label="Description courte" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-gray-600 mb-1">Description longue (page produit)</label>
          <textarea rows={4} value={form.longDescription} onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="md:col-span-2">
          <IconPicker value={form.iconSvgPath} onChange={(v) => setForm({ ...form, iconSvgPath: v })} color={form.color} />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
          Visible sur le site vitrine
        </label>
      </div>
      <div className="flex justify-end mt-4">
        <button onClick={save} disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">
          <Save size={16} />
          {saving ? 'Sauvegarde...' : 'Enregistrer'}
        </button>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
  );
}

function FeaturesEditor({ app, onReload }) {
  const [draft, setDraft] = useState({ title: '', description: '', iconSvgPath: '' });

  const add = async () => {
    if (!draft.title) return;
    try {
      await api.createAppFeature(app.id, { ...draft, order: (app.features?.length ?? 0) + 1 });
      setDraft({ title: '', description: '', iconSvgPath: '' });
      await onReload();
    } catch (err) { alert(err.message); }
  };
  const remove = async (featureId) => {
    if (!confirm('Supprimer cette fonctionnalité ?')) return;
    try { await api.deleteAppFeature(app.id, featureId); await onReload(); }
    catch (err) { alert(err.message); }
  };
  const updateField = async (featureId, patch) => {
    try { await api.updateAppFeature(app.id, featureId, patch); await onReload(); }
    catch (err) { alert(err.message); }
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="font-semibold text-gray-900 mb-4">Fonctionnalités ({app.features?.length ?? 0})</h2>
      <div className="space-y-2 mb-4">
        {(app.features || []).map((f) => (
          <FeatureRow key={f.id} feature={f} onUpdate={(patch) => updateField(f.id, patch)} onDelete={() => remove(f.id)} />
        ))}
      </div>
      <div className="border-t border-gray-100 pt-3 space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input type="text" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Titre"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Description"
            className="md:col-span-2 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <IconPicker value={draft.iconSvgPath} onChange={(v) => setDraft({ ...draft, iconSvgPath: v })} color="blue" />
        <div className="flex justify-end">
          <button onClick={add} className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={14} />
            Ajouter la fonctionnalité
          </button>
        </div>
      </div>
    </section>
  );
}

function FeatureRow({ feature, onUpdate, onDelete }) {
  const [title, setTitle] = useState(feature.title);
  const [description, setDescription] = useState(feature.description);
  const [iconSvgPath, setIconSvgPath] = useState(feature.iconSvgPath || '');
  const [pickerOpen, setPickerOpen] = useState(false);

  const dirty =
    title !== feature.title ||
    description !== feature.description ||
    iconSvgPath !== (feature.iconSvgPath || '');

  return (
    <div className="border border-gray-100 rounded-lg p-2">
      <div className="flex items-start gap-2">
        {/* Icon preview cliquable */}
        <button
          type="button"
          onClick={() => setPickerOpen(!pickerOpen)}
          className="w-9 h-9 flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
          title="Cliquer pour changer l'icône"
        >
          {iconSvgPath ? (
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconSvgPath} />
            </svg>
          ) : (
            <span className="text-white text-xs">?</span>
          )}
        </button>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre"
            className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"
            className="md:col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        {dirty && (
          <button onClick={() => onUpdate({ title, description, iconSvgPath })}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Enregistrer">
            <Save size={14} />
          </button>
        )}
        <button onClick={onDelete} className="p-1.5 text-red-500 hover:bg-red-50 rounded" title="Supprimer">
          <Trash2 size={14} />
        </button>
      </div>

      {/* Icon picker dépliable */}
      {pickerOpen && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <IconPicker value={iconSvgPath} onChange={setIconSvgPath} color="blue" />
        </div>
      )}
    </div>
  );
}

// Catalogue des options activables sur une licence de cette app. Rien à voir
// avec l'onglet « Fonctionnalités », qui est l'argumentaire du site public :
// ici chaque ligne devient une case à cocher sur la fiche d'une licence.
function OptionsEditor({ app, onReload }) {
  const [draft, setDraft] = useState({ code: '', label: '', description: '' });

  const add = async () => {
    if (!draft.code.trim() || !draft.label.trim()) return;
    try {
      await api.createAppOption(app.id, { ...draft, order: (app.options?.length ?? 0) + 1 });
      setDraft({ code: '', label: '', description: '' });
      await onReload();
    } catch (err) { alert(err.message); }
  };
  const remove = async (optionId, code) => {
    if (!confirm(
      `Retirer l'option « ${code} » du catalogue ?\n\n`
      + 'Les licences qui la portent gardent le code : elles continueront à '
      + "l'appliquer tant qu'on ne le décoche pas licence par licence."
    )) return;
    try { await api.deleteAppOption(app.id, optionId); await onReload(); }
    catch (err) { alert(err.message); }
  };
  const updateField = async (optionId, patch) => {
    try { await api.updateAppOption(app.id, optionId, patch); await onReload(); }
    catch (err) { alert(err.message); }
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="font-semibold text-gray-900 mb-1">Options de licence ({app.options?.length ?? 0})</h2>
      <p className="text-xs text-gray-500 mb-4">
        Chaque option devient une case à cocher sur la fiche des licences de cette app, et part
        dans le JWT quand elle est cochée. Le <strong>code</strong> est le contrat avec le binaire :
        c'est la chaîne que l'app teste (<code className="text-[11px]">hasFeature('deliveryNotes')</code>).
        Un code qui ne correspond à rien dans l'app ne fera rien, sans message d'erreur.
      </p>
      {(app.options?.length ?? 0) === 0 && (
        <p className="text-sm text-gray-400 mb-4">
          Aucune option : les licences de cette app n'afficheront aucune case à cocher.
        </p>
      )}
      <div className="space-y-2 mb-4">
        {(app.options || []).map((o) => (
          <OptionRow key={o.id} option={o} onUpdate={(patch) => updateField(o.id, patch)} onDelete={() => remove(o.id, o.code)} />
        ))}
      </div>
      <div className="border-t border-gray-100 pt-3 space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input type="text" value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value })} placeholder="Code (ex. deliveryNotes)"
            className="px-3 py-2 text-sm font-mono border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} placeholder="Libellé (ex. Saisie de BL)"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Description (facultatif)"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="flex justify-end">
          <button onClick={add} className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={14} />
            Ajouter l'option
          </button>
        </div>
      </div>
    </section>
  );
}

function OptionRow({ option, onUpdate, onDelete }) {
  const [code, setCode] = useState(option.code);
  const [label, setLabel] = useState(option.label);
  const [description, setDescription] = useState(option.description || '');

  const dirty =
    code !== option.code ||
    label !== option.label ||
    description !== (option.description || '');

  return (
    <div className="border border-gray-100 rounded-lg p-2">
      <div className="flex items-start gap-2">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
          <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code"
            className="px-2 py-1.5 text-sm font-mono border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Libellé"
            className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"
            className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        {dirty && (
          <button onClick={() => onUpdate({ code, label, description })}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Enregistrer">
            <Save size={14} />
          </button>
        )}
        <button onClick={onDelete} className="p-1.5 text-red-500 hover:bg-red-50 rounded" title="Retirer du catalogue">
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

function PlansEditor({ app, onReload }) {
  const [draft, setDraft] = useState({ name: '', price: '', period: '/mois', featuresText: '', isFeatured: false, ctaLabel: 'Demander une démo' });

  const add = async () => {
    if (!draft.name || !draft.price) return;
    const features = draft.featuresText.split('\n').map(s => s.trim()).filter(Boolean);
    try {
      await api.createAppPlan(app.id, {
        name: draft.name, price: draft.price, period: draft.period,
        features, isFeatured: draft.isFeatured, ctaLabel: draft.ctaLabel,
        order: (app.pricingPlans?.length ?? 0) + 1,
      });
      setDraft({ name: '', price: '', period: '/mois', featuresText: '', isFeatured: false, ctaLabel: 'Demander une démo' });
      await onReload();
    } catch (err) { alert(err.message); }
  };
  const remove = async (planId) => {
    if (!confirm('Supprimer ce plan tarifaire ?')) return;
    try { await api.deleteAppPlan(app.id, planId); await onReload(); }
    catch (err) { alert(err.message); }
  };
  const update = async (planId, patch) => {
    try { await api.updateAppPlan(app.id, planId, patch); await onReload(); }
    catch (err) { alert(err.message); }
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="font-semibold text-gray-900 mb-4">Plans tarifaires ({app.pricingPlans?.length ?? 0})</h2>
      <div className="space-y-2 mb-4">
        {(app.pricingPlans || []).map((p) => (
          <PlanRow key={p.id} plan={p} onUpdate={(patch) => update(p.id, patch)} onDelete={() => remove(p.id)} />
        ))}
      </div>

      <div className="border-t border-gray-100 pt-3 space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <input type="text" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Nom (Pro, Starter...)"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="Prix (200 €)"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} placeholder="Période (/mois)"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" value={draft.ctaLabel} onChange={(e) => setDraft({ ...draft, ctaLabel: e.target.value })} placeholder="CTA"
            className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <textarea rows={3} value={draft.featuresText} onChange={(e) => setDraft({ ...draft, featuresText: e.target.value })}
          placeholder="Fonctionnalités incluses (1 par ligne)"
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={draft.isFeatured} onChange={(e) => setDraft({ ...draft, isFeatured: e.target.checked })} />
            Mis en avant (plan recommandé)
          </label>
          <button onClick={add} className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={14} />
            Ajouter le plan
          </button>
        </div>
      </div>
    </section>
  );
}

function PlanRow({ plan, onUpdate, onDelete }) {
  const initialFeaturesText = (Array.isArray(plan.features) ? plan.features : []).join('\n');
  const [name, setName]                 = useState(plan.name);
  const [price, setPrice]               = useState(plan.price);
  const [period, setPeriod]             = useState(plan.period || '');
  const [ctaLabel, setCtaLabel]         = useState(plan.ctaLabel || '');
  const [isFeatured, setIsFeatured]     = useState(!!plan.isFeatured);
  const [featuresText, setFeaturesText] = useState(initialFeaturesText);

  const dirty =
    name !== plan.name ||
    price !== plan.price ||
    period !== (plan.period || '') ||
    ctaLabel !== (plan.ctaLabel || '') ||
    isFeatured !== !!plan.isFeatured ||
    featuresText !== initialFeaturesText;

  const save = () => {
    const features = featuresText.split('\n').map(s => s.trim()).filter(Boolean);
    onUpdate({ name, price, period, ctaLabel, isFeatured, features });
  };

  return (
    <div className={`p-3 border rounded-lg ${dirty ? 'border-blue-300 bg-blue-50/30' : 'border-gray-100'}`}>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-2">
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom"
          className="px-2 py-1.5 text-sm font-semibold border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Prix"
          className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="text" value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="Période (/mois)"
          className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <input type="text" value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} placeholder="CTA"
          className="md:col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <textarea rows={3} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)}
        placeholder="Fonctionnalités (1 par ligne)"
        className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2" />
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-xs text-gray-700">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
          Mis en avant (⭐ recommandé)
        </label>
        <div className="flex items-center gap-1">
          {dirty && (
            <button onClick={save} className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors">
              <Save size={12} />
              Enregistrer
            </button>
          )}
          <button onClick={onDelete} className="p-1.5 text-red-500 hover:bg-red-50 rounded" title="Supprimer">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function IconPicker({ value, onChange, color = 'blue' }) {
  const [showCustom, setShowCustom] = useState(false);
  const selectedLabel = ICON_LIBRARY.find(i => i.d === value)?.label;

  const COLOR_GRADIENTS = {
    blue:    'from-blue-500 to-blue-600',
    violet:  'from-violet-500 to-violet-600',
    emerald: 'from-emerald-500 to-emerald-600',
    orange:  'from-orange-500 to-orange-600',
    pink:    'from-pink-500 to-pink-600',
    cyan:    'from-cyan-500 to-cyan-600',
  };
  const gradient = COLOR_GRADIENTS[color] || COLOR_GRADIENTS.blue;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-xs font-medium text-gray-600">Icône</label>
        <button type="button" onClick={() => setShowCustom(!showCustom)} className="text-xs text-gray-500 hover:text-blue-600 underline">
          {showCustom ? '← Choisir dans la bibliothèque' : 'Coller un SVG perso →'}
        </button>
      </div>

      <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg mb-2">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
          {value ? (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value} />
            </svg>
          ) : (<span className="text-white text-xs">?</span>)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-900">
            {value ? (selectedLabel || 'Icône personnalisée') : 'Aucune icône'}
          </div>
          <div className="text-xs text-gray-500">
            {value ? 'Aperçu dans la couleur de l\'app' : 'Choisis-en une ci-dessous'}
          </div>
        </div>
      </div>

      {!showCustom ? (
        <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 p-3 bg-white border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
          {ICON_LIBRARY.map((icon) => {
            const isSelected = icon.d === value;
            return (
              <button type="button" key={icon.d} onClick={() => onChange(icon.d)} title={icon.label}
                className={`aspect-square flex items-center justify-center rounded-lg transition-all ${
                  isSelected
                    ? `bg-gradient-to-br ${gradient} shadow-md ring-2 ring-blue-400 ring-offset-1`
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                }`}>
                <svg className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-600'}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon.d} />
                </svg>
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <textarea rows={2} value={value} onChange={(e) => onChange(e.target.value)}
            placeholder='Colle ici l&apos;attribut "d" d&apos;un SVG path — ex: M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
            className="w-full px-3 py-2 text-xs font-mono border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <p className="text-xs text-gray-400 mt-1">
            Récupère des icônes sur <a href="https://heroicons.com" target="_blank" rel="noreferrer" className="underline hover:text-blue-600">heroicons.com</a> ou <a href="https://lucide.dev" target="_blank" rel="noreferrer" className="underline hover:text-blue-600">lucide.dev</a>.
          </p>
        </div>
      )}
    </div>
  );
}

function QrModal({ app, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-8 max-w-md w-full relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <h3 className="font-bold text-gray-900 mb-1">{app.name}</h3>
        <p className="text-sm text-gray-500 mb-6">Scanner pour télécharger l'APK</p>
        <div className="flex justify-center mb-4">
          <img src={app.qrcodeUrl} alt="QR Code" className="w-64 h-64" />
        </div>
        <div className="text-xs text-center text-gray-500 break-all bg-gray-50 p-3 rounded-lg">
          {app.apkUrl}
        </div>
      </div>
    </div>
  );
}
