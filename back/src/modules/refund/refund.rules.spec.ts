import { monthsUsed } from './refund.rules';



describe('monthsUsed', () => {
  // Cancela el mismo día que compró: no usó nada, se le devuelve todo
  it('cuenta 0 meses el mismo día de la compra', () => {
    // Arrange
    const inicio = '2026-01-01';
    const hoy = '2026-01-01';
    const diasDelPlan = 30;

    // Act
    const resultado = monthsUsed(inicio, hoy, diasDelPlan);

    // Assert
    expect(resultado).toBe(0);
  });

  // Con un solo día de uso ya cuenta el mes completo (redondea para arriba)
  it('cuenta 1 mes desde el primer día de uso', () => {
    expect(monthsUsed('2026-01-01', '2026-01-02', 30)).toBe(1);
  });

  // Límite: 30 días / 30 = exactamente 1, todavía es el primer mes
  it('sigue contando 1 mes el último día del primer período', () => {
    expect(monthsUsed('2026-01-01', '2026-01-31', 30)).toBe(1);
  });

  // Límite: 31 días / 30 = 1,03, redondeado para arriba ya son 2 meses
  it('pasa a 2 meses el día que empieza el segundo período', () => {
    expect(monthsUsed('2026-01-01', '2026-02-01', 30)).toBe(2);
  });

  // Compra de 12 meses cancelada en abril: 90 días = 3 meses usados
  it('cuenta los meses usados de una compra de 12 meses', () => {
    expect(monthsUsed('2026-01-01', '2026-04-01', 30)).toBe(3);
  });

  // Entrada inválida: si hoy es anterior al inicio, devuelve 0 y no un negativo
  it('devuelve 0 si "hoy" es anterior a la fecha de inicio', () => {
    expect(monthsUsed('2026-03-10', '2026-03-01', 30)).toBe(0);
  });

  // Las fechas pueden llegar como texto (base de datos) o como Date (JavaScript)
  // En JavaScript los meses empiezan en 0, así que (2026, 0, 1) es el 1 de enero
  it('acepta un objeto Date además de un string', () => {
    expect(monthsUsed(new Date(2026, 0, 1), '2026-02-01', 30)).toBe(2);
  });
  
});










