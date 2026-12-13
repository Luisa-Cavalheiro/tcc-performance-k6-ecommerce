export function generateUser(prefix) {
    return {
        name: `Usuario ${prefix}`,
        email: `teste_${prefix}@k6tests.com`,
        password: '123456'
    };
}