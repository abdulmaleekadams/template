import type { Module } from '../models/module.model';

export interface ModuleReadListResponse {
  data: Module[];
  responseCode: string;
  responseMessage: string;
}
