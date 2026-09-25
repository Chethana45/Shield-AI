import { ApiResponse, HealthStatus } from '@shieldai/types';

const API_BASE = '/api/v1';

export class ApiClient {
  public static async getHealth(): Promise<HealthStatus> {
    const res = await fetch('/health');
    if (!res.ok) {
      throw new Error(`Health check failed with status ${res.status}`);
    }
    const body: ApiResponse<HealthStatus> = await res.json();
    if (!body.success) {
      throw new Error(body.error.message);
    }
    return body.data;
  }

  public static async getApiHealth(): Promise<HealthStatus> {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) {
      throw new Error(`API health check failed with status ${res.status}`);
    }
    const body: ApiResponse<HealthStatus> = await res.json();
    if (!body.success) {
      throw new Error(body.error.message);
    }
    return body.data;
  }
}
