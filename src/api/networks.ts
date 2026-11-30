// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseAPI } from './base';
import { Network } from '../models/networks';

/**
 * API service for network-related endpoints.
 */
export class NetworksAPI extends BaseAPI {
  /**
   * Get a list of supported blockchain networks.
   * 
   * @returns List of supported networks
   */
  async list(): Promise<Network[]> {
    return this._get<Network[]>('/networks');
  }
} 