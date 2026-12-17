const API_BASE = '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('admin_token');
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (res.status === 401) {
    localStorage.removeItem('admin_token');
    window.location.href = '/login';
    throw new Error('Non autorisé');
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur serveur');
  return data;
}

export const api = {
  // Auth
  login: (body) => request('/admin/auth/login', { method: 'POST', body }),

  // Companies
  getCompanies: () => request('/admin/companies'),
  getCompany: (id) => request(`/admin/companies/${id}`),
  createCompany: (body) => request('/admin/companies', { method: 'POST', body }),
  updateCompany: (id, body) => request(`/admin/companies/${id}`, { method: 'PUT', body }),
  deleteCompany: (id) => request(`/admin/companies/${id}`, { method: 'DELETE' }),
  updateCompanyConfig: (id, body) => request(`/admin/companies/${id}/config`, { method: 'PUT', body }),
  uploadLogo: async (companyId, file) => {
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('logo', file);
    const res = await fetch(`${API_BASE}/admin/companies/${companyId}/logo`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur upload');
    return data;
  },

  // Apps
  getApps: () => request('/admin/apps'),
  getApp: (id) => request(`/admin/apps/${id}`),
  createApp: (body) => request('/admin/apps', { method: 'POST', body }),
  updateApp: (id, body) => request(`/admin/apps/${id}`, { method: 'PUT', body }),
  deleteApp: (id) => request(`/admin/apps/${id}`, { method: 'DELETE' }),
  uploadApk: async (appId, file, version, releaseNotes, buildNumber) => {
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('apk', file);
    if (version) formData.append('version', version);
    if (releaseNotes) formData.append('releaseNotes', releaseNotes);
    if (buildNumber) formData.append('buildNumber', String(buildNumber));
    const res = await fetch(`${API_BASE}/admin/apps/${appId}/apk`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur upload APK');
    return data;
  },
  deleteApk: (appId) => request(`/admin/apps/${appId}/apk`, { method: 'DELETE' }),
  uploadServiceBundle: async (appId, file, version) => {
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('bundle', file);
    if (version) formData.append('version', version);
    const res = await fetch(`${API_BASE}/admin/apps/${appId}/service-bundle`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur upload service bundle');
    return data;
  },
  deleteServiceBundle: (appId) => request(`/admin/apps/${appId}/service-bundle`, { method: 'DELETE' }),

  // App features (marketing)
  createAppFeature: (appId, body) => request(`/admin/apps/${appId}/features`, { method: 'POST', body }),
  updateAppFeature: (appId, featureId, body) =>
    request(`/admin/apps/${appId}/features/${featureId}`, { method: 'PUT', body }),
  deleteAppFeature: (appId, featureId) =>
    request(`/admin/apps/${appId}/features/${featureId}`, { method: 'DELETE' }),

  // Options de licence (fonctionnel) : catalogue des cases à cocher d'une app
  createAppOption: (appId, body) => request(`/admin/apps/${appId}/options`, { method: 'POST', body }),
  updateAppOption: (appId, optionId, body) =>
    request(`/admin/apps/${appId}/options/${optionId}`, { method: 'PUT', body }),
  deleteAppOption: (appId, optionId) =>
    request(`/admin/apps/${appId}/options/${optionId}`, { method: 'DELETE' }),

  // App pricing plans (marketing)
  createAppPlan: (appId, body) => request(`/admin/apps/${appId}/plans`, { method: 'POST', body }),
  updateAppPlan: (appId, planId, body) =>
    request(`/admin/apps/${appId}/plans/${planId}`, { method: 'PUT', body }),
  deleteAppPlan: (appId, planId) =>
    request(`/admin/apps/${appId}/plans/${planId}`, { method: 'DELETE' }),

  // Blog posts
  getBlogPosts: () => request('/admin/blog'),
  getBlogPost: (id) => request(`/admin/blog/${id}`),
  createBlogPost: (body) => request('/admin/blog', { method: 'POST', body }),
  updateBlogPost: (id, body) => request(`/admin/blog/${id}`, { method: 'PUT', body }),
  deleteBlogPost: (id) => request(`/admin/blog/${id}`, { method: 'DELETE' }),

  // Licenses
  getLicenses: (appId) => request(`/admin/licenses${appId ? `?appId=${appId}` : ''}`),
  getLicense: (id) => request(`/admin/licenses/${id}`),
  createLicense: (body) => request('/admin/licenses', { method: 'POST', body }),
  updateLicense: (id, body) => request(`/admin/licenses/${id}`, { method: 'PUT', body }),
  revokeLicense: (id) => request(`/admin/licenses/${id}/revoke`, { method: 'POST' }),
  renewLicense: (id, body) => request(`/admin/licenses/${id}/renew`, { method: 'POST', body }),
  blockLicense: (id) => request(`/admin/licenses/${id}/block`, { method: 'POST' }),
  unblockLicense: (id) => request(`/admin/licenses/${id}/unblock`, { method: 'POST' }),
  getLicenseDevices: (id) => request(`/admin/licenses/${id}/devices`),
  deactivateDevice: (licenseId, deviceId) =>
    request(`/admin/licenses/${licenseId}/devices/${deviceId}/deactivate`, { method: 'POST' }),
  updateDeviceOwner: (licenseId, deviceId, owner) =>
    request(`/admin/licenses/${licenseId}/devices/${deviceId}/owner`, { method: 'PUT', body: { owner } }),
  updateDeviceDatabase: (licenseId, deviceId, body) =>
    request(`/admin/licenses/${licenseId}/devices/${deviceId}/database`, { method: 'PUT', body }),
  // Instances SQL d'une licence
  getLicenseInstances: (licenseId) => request(`/admin/licenses/${licenseId}/instances`),
  createLicenseInstance: (licenseId, body) =>
    request(`/admin/licenses/${licenseId}/instances`, { method: 'POST', body }),
  updateLicenseInstance: (licenseId, instanceId, body) =>
    request(`/admin/licenses/${licenseId}/instances/${instanceId}`, { method: 'PUT', body }),
  deleteLicenseInstance: (licenseId, instanceId) =>
    request(`/admin/licenses/${licenseId}/instances/${instanceId}`, { method: 'DELETE' }),

  // Bases d'une instance
  createLicenseDatabase: (licenseId, instanceId, body) =>
    request(`/admin/licenses/${licenseId}/instances/${instanceId}/databases`, { method: 'POST', body }),
  updateLicenseDatabase: (licenseId, instanceId, databaseId, body) =>
    request(`/admin/licenses/${licenseId}/instances/${instanceId}/databases/${databaseId}`, { method: 'PUT', body }),
  deleteLicenseDatabase: (licenseId, instanceId, databaseId) =>
    request(`/admin/licenses/${licenseId}/instances/${instanceId}/databases/${databaseId}`, { method: 'DELETE' }),

  // Deployments (SyncService)
  getDeployments: (companyId) => request(`/admin/deployments${companyId ? `?companyId=${companyId}` : ''}`),
  getDeployment: (id) => request(`/admin/deployments/${id}`),
  createDeployment: (body) => request('/admin/deployments', { method: 'POST', body }),
  updateDeployment: (id, body) => request(`/admin/deployments/${id}`, { method: 'PUT', body }),
  deleteDeployment: (id) => request(`/admin/deployments/${id}`, { method: 'DELETE' }),
  regenerateDeploymentApiKey: (id) => request(`/admin/deployments/${id}/regenerate-api-key`, { method: 'POST' }),
  generateDeploymentCertificate: (id, body) =>
    request(`/admin/deployments/${id}/generate-certificate`, { method: 'POST', body }),
  downloadDeploymentBundle: async (id) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`${API_BASE}/admin/deployments/${id}/bundle`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Erreur téléchargement bundle');
    }
    const blob = await res.blob();
    const disposition = res.headers.get('content-disposition') || '';
    const match = disposition.match(/filename="(.+)"/);
    const filename = match?.[1] || 'SyncService_bundle.zip';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  downloadDeploymentInstallScript: async (id) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`${API_BASE}/admin/deployments/${id}/install-script`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Erreur téléchargement Install.ps1');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Install.ps1';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  downloadDeploymentCertificate: async (id) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`${API_BASE}/admin/deployments/${id}/certificate`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Erreur téléchargement certificat');
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'certificate.pfx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  downloadDeploymentAppsettings: async (id) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`${API_BASE}/admin/deployments/${id}/appsettings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Erreur téléchargement appsettings.json');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'appsettings.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },

  // Analytics
  getOverview: () => request('/admin/analytics/overview'),
  getUsage: (days = 30) => request(`/admin/analytics/usage?days=${days}`),

  // Contacts
  getContacts: () => request('/admin/contacts'),
  getContactsUnreadCount: () => request('/admin/contacts/unread-count'),
  updateContact: (id, body) => request(`/admin/contacts/${id}`, { method: 'PUT', body }),
  deleteContact: (id) => request(`/admin/contacts/${id}`, { method: 'DELETE' }),
};
