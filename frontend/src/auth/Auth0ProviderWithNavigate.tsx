import {
  Auth0Context,
  Auth0Provider,
  type Auth0ContextInterface,
} from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

const insecureOriginError = () =>
  Promise.reject(new Error("Auth0 requires a secure origin."));

const insecureAuthContext = {
  isAuthenticated: false,
  isLoading: false,
  user: undefined,
  getAccessTokenSilently: insecureOriginError,
  getAccessTokenWithPopup: insecureOriginError,
  getIdTokenClaims: async () => undefined,
  loginWithRedirect: insecureOriginError,
  loginWithPopup: insecureOriginError,
  logout: async () => undefined,
  handleRedirectCallback: insecureOriginError,
} as Auth0ContextInterface;

const canUseAuth0 = () =>
  typeof window === "undefined" || Boolean(window.crypto?.subtle);

const Auth0ProviderWithNavigate = ({ children }: Props) => {
  const navigate = useNavigate();
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_AUTH0_CALLBACK_URL;
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;

  if (!canUseAuth0()) {
    return (
      <Auth0Context.Provider value={insecureAuthContext}>
        {children}
      </Auth0Context.Provider>
    );
  }

  if (!domain || !clientId || !redirectUri || !audience) {
    throw new Error("Unable to intialize auth");
  }

  const onRedirectCallback = () => {
    navigate("/auth-callback");
  };

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{ redirect_uri: redirectUri, audience }}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;
