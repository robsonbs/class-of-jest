test('ver a lista de usuários', async () => {
    const response = await fetch('http://localhost:3000/usuarios');
    const responseBody = await response.json();
    expect(responseBody).toHaveLength(0);
})

test('adiciona um usuário', async () => {
    const responseC = await fetch('http://localhost:3000/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nome: "Robson"
        })
    });
    expect(responseC.status).toBe(201)

    const response = await fetch('http://localhost:3000/usuarios');
    const responseBody = await response.json();
    expect(responseBody.length).toBeGreaterThanOrEqual(1);
})  