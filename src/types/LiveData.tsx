export type LiveData = {
    online: string[];
    data: { [key: string]: Record };
};

export type GpuDevice = {
  name?: string;
  /** VRAM total, bytes */
  memory_total?: number;
  /** VRAM used, bytes */
  memory_used?: number;
  /** Utilization, 0-100 */
  utilization?: number;
  /** Temperature, °C */
  temperature?: number;
};

export type GpuInfo = {
  count?: number;
  average_usage?: number;
  detailed_info?: GpuDevice[];
};

export type Record = {
  cpu: {
    usage: number;
  };
  ram: {
    used: number;
  };
  swap: {
    used: number;
  };
  load: {
    load1: number;
    load5: number;
    load15: number;
  };
  disk: {
    used: number;
  };
  network: {
    up: number;
    down: number;
    totalUp: number;
    totalDown: number;
  };
  connections: {
    tcp: number;
    udp: number;
  };
  /** Absent on nodes without a GPU / agents not run with --gpu */
  gpu?: GpuInfo;
  uptime: number;
  process: number;
  message: string;
  updated_at: string;
};

export type LiveDataResponse = {
  data: LiveData;
  status: string;
};
