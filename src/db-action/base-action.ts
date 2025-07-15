import { EntityTarget, FindOptionsWhere, ObjectLiteral, Repository } from "typeorm";

import { AppDataSource } from "@data-source";

export default class BaseRepositoryAction<T extends ObjectLiteral> {
  protected repository: Repository<T>;

  constructor(entity: EntityTarget<T>) {
    this.repository = AppDataSource.getRepository(entity);
  }

  async findAll(): Promise<T[]> {
    return this.repository.find();
  }

  async findById(condition: FindOptionsWhere<T> | FindOptionsWhere<T>[]): Promise<T | null> {
    return this.repository.findOneBy(condition);
  }

  async findByCondition(condition: Partial<T>): Promise<T[]> {
    return this.repository.find({ where: condition });
  }

  async create(data: import("typeorm").DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(data);
    return await this.repository.save(entity);
  }

  async update(condition: FindOptionsWhere<T> | FindOptionsWhere<T>[], data: Partial<T>): Promise<T | null> {
    const entity = await this.findById(condition);
    if (!entity) return null;
    Object.assign(entity, data);
    return this.repository.save(entity);
  }

  async delete(condition: FindOptionsWhere<T> | FindOptionsWhere<T>[]): Promise<boolean> {
    const result = await this.repository.delete(condition);
    return result.affected !== 0;
  }

  async findWithPagination(skip: number, take: number): Promise<T[]> {
    return this.repository.find({ skip, take });
  }
}
