// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Blockchain network information.
 */
export interface Network {
  /**
   * Network identifier (e.g., "ethereum", "solana").
   */
  id: string;
  
  /**
   * Human-readable name of the network.
   */
  display_name: string;
  
  /**
   * Network logo URL.
   */
  logo_url?: string;
  
  /**
   * Number of DEXes on the network.
   */
  dexes_count: number;
} 