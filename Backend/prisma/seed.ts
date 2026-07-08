// El contenido real de la base de conocimiento y del catálogo de servicios ahora
// se registra a través del panel de administración (/registerkb), no desde este
// script. Se deja como no-op para no romper `npm run db:seed`.
async function main(): Promise<void> {
  console.log('Nada que sembrar — usa el panel de administración en /registerkb.');
}

main();
