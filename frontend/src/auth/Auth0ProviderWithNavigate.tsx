import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { ensureAuth0SubtleCrypto } from "./ensureAuth0SubtleCrypto";

type Props = {
  children: React.ReactNode;
};

ensureAuth0SubtleCrypto();

const Auth0ProviderWithNavigate = ({ children }: Props) => {
  const navigate = useNavigate();
  ensureAuth0SubtleCrypto();
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_AUTH0_CALLBACK_URL;
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;
  

  if (!domain || !clientId || !redirectUri || !audience) {
    throw new Error("Unable to intialize auth");
  }

  const onRedirectCallback = () => {
     navigate("/auth-callback");
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{ redirect_uri: redirectUri,
        audience
       }}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;
