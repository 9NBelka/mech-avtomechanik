
export enum JobStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_PARTS = 'WAITING_PARTS',
  COMPLETED = 'COMPLETED'
}

export interface Part {
  id: string;
  name: string;
  status: 'ordered' | 'in_stock' | 'needed';
  price?: number;
}

export interface ServiceJob {
  id: string;
  carModel: string;
  licensePlate: string;
  clientName: string;
  status: JobStatus;
  startTime: string;
  photos: string[];
  diagnostics: string[];
  parts: Part[];
}

export interface AppState {
  currentView: 'landing' | 'app' | 'demo-form';
}
