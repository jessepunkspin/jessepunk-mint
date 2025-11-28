declare module 'thirdweb' {
  export function createThirdwebClient(config: { clientId: string }): any;
  export function getContract(config: { client: any; chain: any; address: string }): any;
}

declare module 'thirdweb/chains' {
  export function defineChain(chainId: number): any;
}

declare module 'thirdweb/react' {
  export function ConnectButton(props: any): JSX.Element;
  export function TransactionButton(props: any): JSX.Element;
  export function useActiveAccount(): any;
  export function ThirdwebProvider(props: { children: React.ReactNode }): JSX.Element;
}

declare module 'thirdweb/extensions/erc721' {
  export function claimTo(config: { contract: any; to: string; quantity: bigint }): any;
}
