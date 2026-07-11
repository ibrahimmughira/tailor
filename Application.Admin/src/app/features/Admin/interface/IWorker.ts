export interface IWorker {
  id: string;
  fullName: string;
  phone?: string;
  type: WorkerType;
  jobTitle: string;
  hireDate: Date;
  salary?: number;
  isActive: boolean;
  imageUrl?: string;
  activationPin?:string;
}

export type WorkerType = 'Tailor' | 'Cutter' | 'Supervisor' | 'Admin';

export interface ICreateWorker {
  Email: string;
  fullName: string;
  phone?: string;
  type: WorkerType;
  jobTitle?: string;
  hireDate?: Date;
  salary?: number;
  address?: string;
}

export interface IUpdateWorker {
  fullName?: string;
  phone?: string;
  type?: WorkerType;
  jobTitle?: string;
  salary?: number;
  address?: string;
  isActive?: boolean;
}

