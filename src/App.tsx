import {
  useConnect,
  useConnection,
  useConnectors,
  useDisconnect,
  WagmiProvider,
} from "wagmi";
import { config } from "./config";
import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = new QueryClient();

function App() {
  return (
    <>
      <WagmiProvider config={config}>
        <QueryClientProvider client={client}>
          <ConnectWallet></ConnectWallet>
        </QueryClientProvider>
      </WagmiProvider>
    </>
  );
}

function ConnectWallet() {
  const { address } = useConnection();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const connectors = useConnectors();

  if (address) {
    return (
      <>
        you are connected to: {address}
        <button onClick={() => disconnect()}>Disconnect</button>
      </>
    );
  }

  return (
    <div>
      {connectors.map(connector => (
        <button
          key={connector.id}
          onClick={() => connect({ connector: connector })}
        >
          Connect via {connector.name}
        </button>
      ))}
    </div>
  );
}

export default App;
