import "reflect-metadata";

import { Column, CreateDateColumn, Entity,  ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Categories } from "./Categories.entity";
import { SKUs } from "./SKUs.entity";

@Entity({ name: "products" })
export class Products {
  @PrimaryGeneratedColumn("uuid", { name: "product_id" })
  productId!: string;

  @Column({ name:"name", nullable: true, unique: true })
  name!: string;

  @Column({ name: "description", nullable: true })
  description?: string;

  @ManyToOne(() => Categories, (category: Categories) => category.products, { nullable: false })
  category!: Categories;

  @OneToMany(() => SKUs, sku => sku.product, { cascade: true })
  skus!: SKUs[];

  @CreateDateColumn({ name: "created_at", default: new Date() })
  createdAt?: Date;

  @UpdateDateColumn({ name: "updated_at", default: new Date() })
  updatedAt?: Date;
}
