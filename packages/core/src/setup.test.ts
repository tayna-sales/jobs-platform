// Teste temporário: confirma que Jest e TypeScript funcionam juntos.
describe('setup', () => {
  it('runs a TypeScript test', () => {
    const total: number = 1 + 1;
    expect(total).toBe(2);
  });
});
