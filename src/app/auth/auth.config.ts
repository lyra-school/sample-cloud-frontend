import { PassedInitialConfig } from 'angular-auth-oidc-client';

export const authConfig: PassedInitialConfig = {
  config: {
    authority:
      'https://cognito-idp.eu-west-1.amazonaws.com/eu-west-1_WrnD3hHwP',
    redirectUrl: 'https://master.d4o3jclth6qok.amplifyapp.com/', // change this to actual site
    postLogoutRedirectUri: window.location.origin,
    clientId: '3esk3pjqpqbglbmped2511uae6',
    scope: 'phone openid email', // 'openid profile offline_access ' + your scopes
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
    renewTimeBeforeTokenExpiresInSeconds: 30,
  },
};
