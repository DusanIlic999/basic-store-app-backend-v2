import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './user.shema';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(email: string, pass: string) {
    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(pass, saltOrRounds);
    const createdUser = await this.userModel.create({
      email,
      password: hashedPassword,
    });

    const { password, ...userWithoutPassword } = createdUser.toObject();
    return userWithoutPassword;
  }

  findOne(email: string) {
    return this.userModel.findOne({ email }).exec();
  }
}
