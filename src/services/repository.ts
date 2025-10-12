import axios, { type AxiosInstance, type AxiosResponse } from 'axios';
import type { Node } from '../models/analysis-models';

export default class Repository {
  private axios: AxiosInstance;

  constructor(){
    this.axios = axios.create({
      baseURL: 'http://localhost:5279/api/analyses',
      timeout: 5000,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async Start(formData: FormData): Promise<AxiosResponse<string>> {
    return await this.axios.post(
      '/', 
      formData, 
      {
        headers: {
        'Content-Type': 'multipart/form-data'
        },    
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          console.log(`Progresso: ${percentCompleted}%`);
        }
      }
    );
  }

  async State(id: string): Promise<AxiosResponse<0 | 1 | 2 | 3>> {
    return await this.axios.get(`/${id}/state`);
  }
  
  async GetExplorer(id: string): Promise<AxiosResponse<Node>> {
    return await this.axios.get(`/${id}/explorer`);
  }

  async GetDiagram(id: string): Promise<AxiosResponse<string>> {
    return await this.axios.get(`/${id}/diagram`);
  }
  
  async GetTracking(id: string): Promise<AxiosResponse<string>> {
    return await this.axios.get(`/${id}/tracking`);
  }
  
  async GetCallGraph(id: string): Promise<AxiosResponse<string>> {
    return await this.axios.get(`/${id}/call-graph`);
  }
}