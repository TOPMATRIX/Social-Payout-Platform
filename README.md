# Social Payout Platform

A Web3 platform for transparent government and NGO aid distribution built on the Stellar blockchain. This platform ensures that aid reaches the right beneficiaries with complete transparency and accountability through blockchain technology.

## Overview

The Social Payout Platform leverages Stellar's fast, low-cost blockchain infrastructure to create a transparent and efficient aid distribution system. Governments and NGOs can create aid programs, verify beneficiaries, distribute funds, and track every transaction on an immutable ledger.

## Key Features

### Transparency & Accountability
- **Blockchain-based tracking**: Every transaction is recorded on the Stellar blockchain
- **Real-time monitoring**: Live dashboard showing program status and fund distribution
- **Audit trail**: Complete transaction history available for public verification
- **Smart contracts**: Automated fund distribution with predefined rules

### Identity Verification
- **Multi-level verification**: Basic, enhanced, and premium verification levels
- **Document management**: Secure storage of verification documents
- **Third-party verification**: Integration with verification organizations
- **Fraud prevention**: Advanced identity checks and duplicate detection

### Efficient Distribution
- **Instant transfers**: Near-instant fund distribution to verified beneficiaries
- **Multi-currency support**: Support for various currencies and digital assets
- **Automated workflows**: Streamlined processes for program creation and management
- **Mobile-friendly**: Responsive design for accessibility on all devices

## Architecture

### Smart Contracts
- **AidDistributionContract**: Manages aid programs and beneficiary distributions
- **VerificationContract**: Handles identity verification processes
- **TreasuryContract**: Manages fund allocation and treasury operations

### Frontend Application
- **Next.js 14**: Modern React framework for server-side rendering
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Stellar SDK**: Integration with Stellar blockchain

### Backend Services
- **Stellar Network**: Blockchain infrastructure for transaction processing
- **Soroban**: Smart contract platform on Stellar
- **IPFS**: Decentralized storage for documents

## Project Structure

```
Social-Payout-Platform/
|-- contracts/                 # Stellar smart contracts
|   |-- src/
|   |   |-- AidDistributionContract.ts
|   |   |-- VerificationContract.ts
|   |   |-- TreasuryContract.ts
|   |   |-- index.ts
|   |-- deploy/
|   |   |-- testnet.ts
|   |-- test/
|   |-- package.json
|   |-- tsconfig.json
|-- frontend/                  # Next.js frontend application
|   |-- src/
|   |   |-- pages/
|   |   |-- components/
|   |   |-- hooks/
|   |   |-- services/
|   |   |-- utils/
|   |   |-- styles/
|   |-- public/
|   |-- package.json
|   |-- tsconfig.json
|   |-- tailwind.config.js
|   |-- next.config.js
|-- docs/                      # Documentation
|-- scripts/                   # Utility scripts
|-- tests/                     # Integration tests
|-- package.json               # Root package.json
|-- README.md
|-- .env.example
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- Stellar account (for testing)
- Freighter wallet (recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/TOPMATRIX/Social-Payout-Platform.git
   cd Social-Payout-Platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   STELLAR_NETWORK=testnet
   STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
   STELLAR_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
   
   AID_DISTRIBUTION_CONTRACT_ADDRESS=
   VERIFICATION_CONTRACT_ADDRESS=
   TREASURY_CONTRACT_ADDRESS=
   
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_NETWORK=testnet
   ```

4. **Deploy smart contracts (testnet)**
   ```bash
   cd contracts
   npm run deploy:testnet
   ```
   
   Update your `.env` file with the deployed contract addresses.

5. **Start the development server**
   ```bash
   cd ..
   npm run dev
   ```

   The application will be available at `http://localhost:3000`.

## Smart Contract Development

### Building Contracts

```bash
cd contracts
npm run build
```

### Testing Contracts

```bash
cd contracts
npm test
```

### Deployment

#### Testnet Deployment
```bash
npm run deploy:testnet
```

#### Mainnet Deployment
```bash
npm run deploy:mainnet
```

## Frontend Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

### Key Components

- **Dashboard**: Overview of programs and metrics
- **Program Management**: Create and manage aid programs
- **Beneficiary Management**: Register and verify beneficiaries
- **Transparency Portal**: Public view of transactions and metrics
- **Wallet Integration**: Connect Stellar wallets for transactions

## API Integration

### Stellar Service

The platform provides a comprehensive Stellar service for blockchain interactions:

```typescript
import { stellarService } from '@/services/stellarService';

// Connect wallet
const walletInfo = await stellarService.connectWallet();

// Send transaction
const result = await stellarService.sendTransaction(
  'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  '100',
  'native'
);

// Get balance
const balance = await stellarService.getBalance();
```

### Contract Interactions

```typescript
import { AidDistributionContract } from '@/contracts';

const contract = new AidDistributionContract(
  contractAddress,
  rpcUrl
);

// Create aid program
const programId = await contract.createAidProgram(
  'Emergency Relief',
  'Emergency aid distribution',
  'Red Cross',
  BigInt(1000000),
  ['ID verification'],
  BigInt(86400000 * 30),
  adminAddress
);
```

## Security Considerations

### Smart Contract Security
- Regular security audits of smart contracts
- Multi-signature requirements for critical operations
- Emergency pause mechanisms
- Comprehensive test coverage

### Application Security
- Input validation and sanitization
- Rate limiting on API endpoints
- Secure storage of sensitive data
- Regular dependency updates

### Financial Security
- Multi-level approval processes
- Treasury management controls
- Transaction monitoring
- Fraud detection algorithms

## Contributing

We welcome contributions to the Social Payout Platform! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Code Style

- Use TypeScript for all new code
- Follow ESLint configuration
- Write comprehensive tests
- Update documentation

## Testing

### Smart Contract Tests
```bash
cd contracts
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Integration Tests
```bash
npm run test:integration
```

## Deployment

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy smart contracts to mainnet**
   ```bash
   cd contracts
   npm run deploy:mainnet
   ```

3. **Deploy frontend**
   ```bash
   cd frontend
   npm run deploy
   ```

### Environment Variables for Production

```env
STELLAR_NETWORK=mainnet
STELLAR_HORIZON_URL=https://horizon.stellar.org
STELLAR_SOROBAN_RPC_URL=https://soroban.stellar.org

# Production contract addresses
AID_DISTRIBUTION_CONTRACT_ADDRESS=...
VERIFICATION_CONTRACT_ADDRESS=...
TREASURY_CONTRACT_ADDRESS=...

NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_NETWORK=mainnet
```

## Monitoring and Analytics

### Key Metrics
- Total aid distributed
- Number of active programs
- Beneficiary verification rates
- Transaction processing times
- Treasury utilization

### Monitoring Tools
- Stellar Explorer for blockchain monitoring
- Custom analytics dashboard
- Error tracking and alerting
- Performance monitoring

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- **Documentation**: [Full documentation](./docs/)
- **Issues**: [GitHub Issues](https://github.com/TOPMATRIX/Social-Payout-Platform/issues)
- **Discussions**: [GitHub Discussions](https://github.com/TOPMATRIX/Social-Payout-Platform/discussions)
- **Email**: support@socialpayout.platform

## Roadmap

### Phase 1 (Current)
- Basic aid distribution functionality
- Identity verification system
- Transparency dashboard
- Stellar integration

### Phase 2 (Q2 2024)
- Mobile application
- Advanced analytics
- Multi-organization support
- Automated compliance checks

### Phase 3 (Q3 2024)
- DeFi integration
- Cross-chain support
- AI-powered fraud detection
- Governance mechanisms

### Phase 4 (Q4 2024)
- Global expansion
- Advanced reporting tools
- API marketplace
- Enterprise features

## Acknowledgments

- **Stellar Development Foundation** for the blockchain infrastructure
- **Freighter** for the wallet integration
- **Open source community** for the tools and libraries
- **NGO partners** for valuable feedback and insights

---

**Built with transparency and efficiency for a better world.**
