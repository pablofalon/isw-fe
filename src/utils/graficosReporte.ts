import type { GrupoReporte } from '../types/reporte';

/** Paleta categórica de los gráficos de reportes (la última se reserva para "Otros"). */
export const PALETA_GRAFICOS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#64748b'];

export const COLOR_ABIERTOS = '#f59e0b';
export const COLOR_CERRADOS = '#16a34a';

const MAX_GRUPOS = PALETA_GRAFICOS.length;

/** Limita a MAX_GRUPOS series: los grupos con menos tickets se agregan en "Otros". */
export function agruparParaGrafico(grupos: GrupoReporte[]): GrupoReporte[] {
  if (grupos.length <= MAX_GRUPOS) return grupos;
  const ordenados = [...grupos].sort((a, b) => b.cantidad - a.cantidad);
  const principales = ordenados.slice(0, MAX_GRUPOS - 1);
  const resto = ordenados.slice(MAX_GRUPOS - 1);
  return [
    ...principales,
    {
      clave: 'Otros',
      cantidad: resto.reduce((suma, g) => suma + g.cantidad, 0),
      abiertos: resto.reduce((suma, g) => suma + g.abiertos, 0),
      cerrados: resto.reduce((suma, g) => suma + g.cerrados, 0),
      promedioResolucionHoras: null,
    },
  ];
}
