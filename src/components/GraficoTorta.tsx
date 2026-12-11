import { PALETA_GRAFICOS } from '../utils/graficosReporte';

export interface DatoGrafico {
  clave: string;
  cantidad: number;
  color?: string;
}

const RADIO = 80;

/** Sector de torta como path SVG; `inicio` y `fraccion` van de 0 a 1 desde las 12 hs. */
function sector(inicio: number, fraccion: number): string {
  const punto = (f: number) => {
    const angulo = 2 * Math.PI * f - Math.PI / 2;
    return `${100 + RADIO * Math.cos(angulo)} ${100 + RADIO * Math.sin(angulo)}`;
  };
  const grande = fraccion > 0.5 ? 1 : 0;
  return `M100 100 L${punto(inicio)} A${RADIO} ${RADIO} 0 ${grande} 1 ${punto(inicio + fraccion)} Z`;
}

/** Torta (o dona con `dona`) con leyenda de cantidades y porcentajes. */
export function GraficoTorta({ datos, dona = false, etiquetaCentro }: {
  datos: DatoGrafico[];
  dona?: boolean;
  etiquetaCentro?: string;
}) {
  const visibles = datos.filter((d) => d.cantidad > 0);
  const total = visibles.reduce((suma, d) => suma + d.cantidad, 0);
  if (total === 0) return <p className="reportes-aviso">Sin datos.</p>;
  const color = (d: DatoGrafico, i: number) => d.color ?? PALETA_GRAFICOS[i % PALETA_GRAFICOS.length];
  let acumulado = 0;

  return (
    <div className="reportes-torta">
      <svg viewBox="0 0 200 200" role="img" aria-label="Gráfico de torta">
        {visibles.length === 1 ? (
          <circle cx="100" cy="100" r={RADIO} fill={color(visibles[0], 0)} />
        ) : (
          visibles.map((dato, i) => {
            const fraccion = dato.cantidad / total;
            const path = sector(acumulado, fraccion);
            acumulado += fraccion;
            return (
              <path key={dato.clave} d={path} fill={color(dato, i)} stroke="#fff" strokeWidth="1.5">
                <title>{`${dato.clave}: ${dato.cantidad} (${Math.round(fraccion * 100)}%)`}</title>
              </path>
            );
          })
        )}
        {dona && (
          <>
            <circle cx="100" cy="100" r="48" fill="#fff" />
            <text x="100" y="104" textAnchor="middle" fontSize="26" fontWeight="700" fill="currentColor">
              {total}
            </text>
            {etiquetaCentro && (
              <text x="100" y="122" textAnchor="middle" fontSize="11" fill="#6b7280">
                {etiquetaCentro}
              </text>
            )}
          </>
        )}
      </svg>
      <ul className="reportes-leyenda">
        {visibles.map((dato, i) => (
          <li key={dato.clave}>
            <span className="reportes-muestra" style={{ background: color(dato, i) }} />
            {dato.clave}
            <strong>
              {dato.cantidad} · {Math.round((dato.cantidad / total) * 100)}%
            </strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Columnas verticales, una por dato. */
export function GraficoColumnas({ datos }: { datos: DatoGrafico[] }) {
  if (datos.every((d) => d.cantidad === 0)) return <p className="reportes-aviso">Sin datos.</p>;
  const maximo = Math.max(1, ...datos.map((d) => d.cantidad));
  return (
    <div className="reportes-columnas" role="img" aria-label="Gráfico de columnas">
      {datos.map((dato, i) => (
        <div className="reportes-columna" key={dato.clave}>
          <span className="reportes-columna-valor">{dato.cantidad}</span>
          <div className="reportes-columna-pista">
            <div
              className="reportes-columna-barra"
              style={{
                height: `${(dato.cantidad / maximo) * 100}%`,
                background: dato.color ?? PALETA_GRAFICOS[i % PALETA_GRAFICOS.length],
              }}
              title={`${dato.clave}: ${dato.cantidad}`}
            />
          </div>
          <span className="reportes-columna-etiqueta" title={dato.clave}>{dato.clave}</span>
        </div>
      ))}
    </div>
  );
}
