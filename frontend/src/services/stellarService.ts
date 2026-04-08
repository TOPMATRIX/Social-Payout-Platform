import { 
  StellarSdk, 
  SorobanRpc, 
  Networks 
} from '@stellar/stellar-sdk';

export interface WalletInfo {
  publicKey: string;
  isConnected: boolean;
  network: string;
  balance?: string;
}

export interface TransactionResult {
  success: boolean;
  transactionHash?: string;
  error?: string;
}

class StellarService {
  private server: StellarSdk.Server;
  private rpc: SorobanRpc.Server;
  private network: string;
  private walletInfo: WalletInfo | null = null;

  constructor() {
    this.network = process.env.NEXT_PUBLIC_NETWORK || 'testnet';
    const horizonUrl = this.network === 'mainnet' 
      ? 'https://horizon.stellar.org' 
      : 'https://horizon-testnet.stellar.org';
    const rpcUrl = this.network === 'mainnet'
      ? 'https://soroban.stellar.org'
      : 'https://soroban-testnet.stellar.org';

    this.server = new StellarSdk.Server(horizonUrl);
    this.rpc = new SorobanRpc.Server(rpcUrl);
  }

  /**
   * Connect to wallet using Freighter
   */
  async connectWallet(): Promise<WalletInfo> {
    try {
      // Check if Freighter is available
      if (!window.freighter) {
        throw new Error('Freighter wallet is not installed');
      }

      // Request user permission and get public key
      const publicKey = await window.freighter.getPublicKey();
      
      if (!publicKey) {
        throw new Error('Failed to get public key from wallet');
      }

      // Get account balance
      const account = await this.server.loadAccount(publicKey);
      const balance = account.balances.find(b => b.asset_type === 'native')?.balance || '0';

      this.walletInfo = {
        publicKey,
        isConnected: true,
        network: this.network,
        balance
      };

      return this.walletInfo;
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw error;
    }
  }

  /**
   * Disconnect wallet
   */
  disconnectWallet(): void {
    this.walletInfo = null;
  }

  /**
   * Get current wallet info
   */
  getWalletInfo(): WalletInfo | null {
    return this.walletInfo;
  }

  /**
   * Send transaction
   */
  async sendTransaction(
    toAddress: string,
    amount: string,
    asset: string = 'native'
  ): Promise<TransactionResult> {
    try {
      if (!this.walletInfo?.isConnected) {
        throw new Error('Wallet not connected');
      }

      const sourceAccount = await this.server.loadAccount(this.walletInfo.publicKey);
      const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: this.network === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET
      })
        .addOperation(StellarSdk.Operation.payment({
          destination: toAddress,
          asset: asset === 'native' ? StellarSdk.Asset.native() : new StellarSdk.Asset(asset, 'issuer'),
          amount: amount
        }))
        .addMemo(StellarSdk.Memo.text('Social Payout Platform'))
        .setTimeout(30)
        .build();

      // Sign transaction with Freighter
      const signedTransaction = await window.freighter.signTransaction(transaction.toXDR());
      const signedXdr = StellarSdk.TransactionBuilder.fromXDR(signedTransaction, this.network === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET);

      // Submit transaction
      const result = await this.server.submitTransaction(signedXdr);

      return {
        success: true,
        transactionHash: result.hash
      };
    } catch (error) {
      console.error('Transaction failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Get account balance
   */
  async getBalance(publicKey?: string): Promise<string> {
    try {
      const accountPublicKey = publicKey || this.walletInfo?.publicKey;
      if (!accountPublicKey) {
        throw new Error('No public key provided');
      }

      const account = await this.server.loadAccount(accountPublicKey);
      const balance = account.balances.find(b => b.asset_type === 'native')?.balance || '0';
      
      return balance;
    } catch (error) {
      console.error('Failed to get balance:', error);
      throw error;
    }
  }

  /**
   * Get transaction history
   */
  async getTransactionHistory(publicKey?: string, limit: number = 10): Promise<any[]> {
    try {
      const accountPublicKey = publicKey || this.walletInfo?.publicKey;
      if (!accountPublicKey) {
        throw new Error('No public key provided');
      }

      const transactions = await this.server
        .transactions()
        .forAccount(accountPublicKey)
        .order('desc')
        .limit(limit)
        .call();

      return transactions.records;
    } catch (error) {
      console.error('Failed to get transaction history:', error);
      throw error;
    }
  }

  /**
   * Interact with smart contract
   */
  async callContract(
    contractAddress: string,
    methodName: string,
    args: any[] = []
  ): Promise<any> {
    try {
      if (!this.walletInfo?.isConnected) {
        throw new Error('Wallet not connected');
      }

      // This is a simplified contract interaction
      // In a real implementation, you would use the Soroban SDK
      // to properly serialize arguments and handle contract calls
      
      console.log(`Calling contract ${contractAddress} method ${methodName} with args:`, args);
      
      // Mock response for demonstration
      return {
        success: true,
        result: 'Contract call successful'
      };
    } catch (error) {
      console.error('Contract call failed:', error);
      throw error;
    }
  }
}

// Extend Window interface for Freighter
declare global {
  interface Window {
    freighter?: {
      getPublicKey: () => Promise<string>;
      signTransaction: (xdr: string) => Promise<string>;
      isConnected: () => Promise<boolean>;
    };
  }
}

export const stellarService = new StellarService();
