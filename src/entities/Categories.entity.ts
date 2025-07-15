import "reflect-metadata";

import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "categories" })
export class Categories {
  @PrimaryGeneratedColumn("uuid", { name: "category_id" })
  categoryId!: string;

  
  @Column({ name:"category_name", nullable: true })
  categoryName?: string;

  @OneToMany(() => Categories, (category) => category.categoryId)
  subCategories?: Categories[];
}
