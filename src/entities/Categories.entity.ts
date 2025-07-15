import "reflect-metadata";

import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "categories",  })
export class Categories {
  @PrimaryGeneratedColumn("uuid", { name: "category_id" })
  categoryId!: string;

  
  @Column({ name:"category_name", nullable: true, unique: true })
  categoryName?: string;

  @ManyToOne(() => Categories, { nullable: true, onDelete: "CASCADE" })
  @JoinColumn({ name: "parent_category_id" })
  parentCategory?: Categories;

  @Column({ name: "parent_category_id", nullable: true })
  parentCategoryId?: string;

  @OneToMany(() => Categories, (category: Categories) => category.parentCategory, {
    cascade: ["remove"]
  })
  subCategories?: Categories[];
}
