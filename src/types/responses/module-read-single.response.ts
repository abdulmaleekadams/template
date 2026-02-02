import type { Module } from '../models/module.model';

export interface ModuleReadSingleResponse {
  data: Module;
  responseCode: string;
  responseMessage: string;
}
