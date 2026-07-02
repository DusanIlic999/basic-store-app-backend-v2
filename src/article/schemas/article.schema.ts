// src/Articles/schemas/Article.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ArticleDocument = Article & Document;

@Schema()
export class Article {
  @Prop({ required: true, unique: true })
  name!: string;

  @Prop()
  description!: string;

  @Prop({ required: true })
  quantity!: number;

  @Prop({ required: true })
  price!: number;
}

export class CreateArticleDto {
  readonly name!: string;
  readonly description!: string;
  readonly quantity!: number;
  readonly price!: number;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
