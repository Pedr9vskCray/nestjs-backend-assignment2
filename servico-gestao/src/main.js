import { NestFactory } from '@nestjs/core';
import { AppModule } from './adaptInterface/Controllers/app.module';
import { Transport } from '@nestjs/microservices'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Conectando ao RabbitMQ
  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: ['amqps://wtebzyoz:icAHF93NWBDXnpm8a_sOlrk5SmzgLCEr@jaragua.lmq.cloudamqp.com/wtebzyoz'],
      queue: 'queue-1',
      queueOptions: {
        durable: true
      }
    }
  });

  // Microservice start
  await app.startAllMicroservices();
  
  // Http start
  await app.listen(process.env.PORT || 3000);
}
bootstrap();