import type { GrupoReporte } from '../types/reporte';
import { GraficoTorta } from './GraficoTorta';
import { agruparParaGrafico, COLOR_ABIERTOS, COLOR_CERRADOS } from '../utils/graficosReporte';

interface Props {
  grupos: GrupoReporte[];
  titulo: string;
}

/** Gráficos de CU20: distribución de tickets (torta) y abiertos vs. cerrados (barras). */
export function GraficosReporte({ grupos, titulo }: Props) {
  const datos = agruparParaGrafico(grupos).filter((g) => g.cantidad > 0);
  const maximo = Math.max(1, ...datos.map((g) => Math.max(g.abiertos, g.cerrados)));

  return (
    <div className="reportes-graficos">
      <section className="reportes-grafico" aria-label={`Distribución de tickets por ${titulo}`}>
        <h4>Distribución de tickets por {titulo}</h4>
        <GraficoTorta datos={datos} />
      </section>

      <section className="reportes-grafico" aria-label={`Tickets abiertos y cerrados por ${titulo}`}>
        <h4>Abiertos y cerrados por {titulo}</h4>
        <div className="reportes-barras-leyenda">
          <span><span className="reportes-muestra" style={{ background: COLOR_ABIERTOS }} /> Abiertos</span>
          <span><span className="reportes-muestra" style={{ background: COLOR_CERRADOS }} /> Cerrados</span>
        </div>
        <div className="reportes-barras" role="img" aria-label="Gráfico de barras">
          {datos.map((grupo) => (
            <div className="reportes-barras-fila" key={grupo.clave}>
              <span className="reportes-barras-etiqueta" title={grupo.clave}>{grupo.clave}</span>
              <div className="reportes-barras-pistas">
                {[
                  { valor: grupo.abiertos, color: COLOR_ABIERTOS, nombre: 'Abiertos' },
                  { valor: grupo.cerrados, color: COLOR_CERRADOS, nombre: 'Cerrados' },
                ].map((barra) => (
                  <div className="reportes-barra-pista" key={barra.nombre}>
                    <div
                      className="reportes-barra"
                      style={{ width: `${(barra.valor / maximo) * 100}%`, background: barra.color }}
                      title={`${grupo.clave} - ${barra.nombre}: ${barra.valor}`}
                    />
                    <span className="reportes-barra-valor">{barra.valor}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
