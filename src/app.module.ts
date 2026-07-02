import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ArticleModule } from './article/article.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    MongooseModule.forRoot(
      'mongodb://dusanilic_db_user:AE8OQ9zfO6DlztN5@ac-ywh7q1r-shard-00-00.1yxzzxj.mongodb.net:27017,ac-ywh7q1r-shard-00-01.1yxzzxj.mongodb.net:27017,ac-ywh7q1r-shard-00-02.1yxzzxj.mongodb.net:27017/?ssl=true&replicaSet=atlas-s1e4qt-shard-0&authSource=admin&appName=Cluster0',
    ),
    ArticleModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
