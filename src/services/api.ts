import { DDDResponse } from '../types/ddd.types';

const BASE_URL = 'https://brasilapi.com.br/api/ddd/v1';

export async function fetchDDDByCode(ddd: string): Promise<DDDResponse> {
  const response = await fetch(`${BASE_URL}/${ddd}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('DDD não encontrado');
    }
    throw new Error('Erro na requisição');
  }

  const data: DDDResponse = await response.json();
  return data;
}