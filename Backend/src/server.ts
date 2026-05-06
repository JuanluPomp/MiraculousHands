import './config/env'; // Validar variables de entorno al arrancar
import { env } from './config/env';
import app from './app';
import { prisma } from './config/prisma';

async function main() {
  // Verificar conexión a la BD antes de aceptar tráfico
  await prisma.$connect();
  console.log('Base de datos conectada');

  const server = app.listen(env.PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${env.PORT}`);
    console.log(`Entorno: ${env.NODE_ENV}`);
  });

  // Cierre graceful
  const shutdown = async (signal: string) => {
    console.log(`\n${signal} recibido. Cerrando servidor...`);
    server.close(async () => {
      await prisma.$disconnect();
      console.log('Servidor cerrado.');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((err) => {
  console.error('Error al iniciar el servidor:', err);
  process.exit(1);
});
