'use strict';

const button = document.getElementById('connect');
const status = document.getElementById('status');
const nonce = new URLSearchParams(location.hash.slice(1)).get('state');

if (!nonce || !/^[\da-f-]{36}$/i.test(nonce)) {
  status.textContent = 'Open this page using Connect Google Drive in the extension.';
} else if (!authConfig.clientId) {
  status.textContent = 'Public sign-in is being set up. Continue using your existing test installation.';
} else if (!globalThis.google?.accounts?.oauth2) {
  status.textContent = 'Google sign-in is unavailable. Check the OAuth setup and reload this page.';
} else {
  const client = google.accounts.oauth2.initTokenClient({
    client_id: authConfig.clientId,
    scope: authConfig.scope,
    include_granted_scopes: false,
    state: nonce,
    callback: result => {
      button.disabled = false;
      if (result.error) {
        status.textContent = result.error_description || result.error;
        return;
      }
      if (result.state !== nonce || !google.accounts.oauth2.hasGrantedAllScopes(result, authConfig.scope)) {
        status.textContent = 'Google Drive read access is required. Try again and grant the requested access.';
        return;
      }
      status.textContent = 'Returning to Drive Now Playing…';
      window.postMessage({
        type: 'drive-now-playing-token',
        state: nonce,
        token: result.access_token,
        expiresIn: Number(result.expires_in),
      }, location.origin);
    },
    error_callback: () => {
      button.disabled = false;
      status.textContent = 'Google sign-in was closed or blocked. Select Authorize Drive access to retry.';
    },
  });
  button.disabled = false;
  button.onclick = () => {
    button.disabled = true;
    status.textContent = 'Waiting for Google sign-in…';
    client.requestAccessToken({ prompt: 'select_account' });
  };
}
