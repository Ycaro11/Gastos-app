export function formatarMoeda(valor: number): string {
  if (valor === undefined || valor === null || isNaN(valor)) {
    return 'R$ 0,00';
  }
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatarData(data: Date | string | number): string {
  const dataObj = new Date(data);
  if (isNaN(dataObj.getTime())) return '';
  return dataObj.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

export function formatarDataHora(data: Date | string | number): string {
  const dataObj = new Date(data);
  if (isNaN(dataObj.getTime())) return '';
  return dataObj.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export const currency = formatarMoeda;
export const formatDateShort = formatarData;