import type { GpuDevice, Record } from "@/types/LiveData";

export interface GpuDeviceView {
  name: string;
  usage: number;
  vramUsed: number;
  vramTotal: number;
  vramPercent: number;
  /** undefined when the agent did not report a (positive) temperature */
  temperature?: number;
}

export interface GpuView {
  count: number;
  /** average utilization, 0-100 */
  usage: number;
  vramUsed: number;
  vramTotal: number;
  vramPercent: number;
  devices: GpuDeviceView[];
}

const num = (v: unknown): number => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const toDevice = (d: GpuDevice | null | undefined): GpuDeviceView => {
  const vramTotal = num(d?.memory_total);
  const vramUsed = num(d?.memory_used);
  const temperature = num(d?.temperature);
  return {
    name: typeof d?.name === "string" ? d.name.trim() : "",
    usage: Math.min(num(d?.utilization), 100),
    vramUsed,
    vramTotal,
    vramPercent: vramTotal > 0 ? Math.min((vramUsed / vramTotal) * 100, 100) : 0,
    temperature: temperature > 0 ? temperature : undefined,
  };
};

/**
 * Normalizes live GPU data. Returns null when the node has no GPU
 * (gpu missing or count is 0) so callers can hide the row entirely.
 */
export function getGpuView(live?: Pick<Record, "gpu"> | null): GpuView | null {
  const gpu = live?.gpu;
  if (!gpu) return null;
  const devices = (Array.isArray(gpu.detailed_info) ? gpu.detailed_info : []).map(toDevice);
  const count = Math.max(num(gpu.count), devices.length);
  if (count <= 0) return null;

  const vramUsed = devices.reduce((a, d) => a + d.vramUsed, 0);
  const vramTotal = devices.reduce((a, d) => a + d.vramTotal, 0);
  const avgFromDevices = devices.length
    ? devices.reduce((a, d) => a + d.usage, 0) / devices.length
    : 0;
  const usage = Math.min(num(gpu.average_usage) || avgFromDevices, 100);

  return {
    count,
    usage,
    vramUsed,
    vramTotal,
    vramPercent: vramTotal > 0 ? Math.min((vramUsed / vramTotal) * 100, 100) : 0,
    devices,
  };
}
