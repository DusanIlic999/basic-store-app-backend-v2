import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Article,
  ArticleDocument,
  CreateArticleDto,
} from './schemas/article.schema';

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    err.code === 11000
  );
}

@Injectable()
export class ArticleService {
  constructor(
    @InjectModel(Article.name) private articleModel: Model<ArticleDocument>,
  ) {}

  async create(createArticleDto: CreateArticleDto): Promise<Article> {
    try {
      const newArticle = new this.articleModel(createArticleDto);
      return await newArticle.save();
    } catch (err: unknown) {
      if (isDuplicateKeyError(err)) {
        throw new ConflictException('An article with this name already exists');
      }
      throw err;
    }
  }

  async findAll(): Promise<Article[]> {
    return this.articleModel.find().exec();
  }

  async findOne(id: string): Promise<Article> {
    const item = await this.articleModel.findById(id).exec();
    if (!item) throw new NotFoundException('Item not found');
    return item;
  }

  async update(id: string, updateItemDto: CreateArticleDto): Promise<Article> {
    try {
      const updatedItem = await this.articleModel
        .findByIdAndUpdate(id, updateItemDto, { new: true })
        .exec();
      if (!updatedItem) throw new NotFoundException('Item not found');
      return updatedItem;
    } catch (err: unknown) {
      if (isDuplicateKeyError(err)) {
        throw new ConflictException('An article with this name already exists');
      }
      throw err;
    }
  }

  async delete(id: string): Promise<any> {
    const deletedItem = await this.articleModel.findByIdAndDelete(id).exec();
    if (!deletedItem) throw new NotFoundException('Item not found');
    return { deleted: true };
  }
}
