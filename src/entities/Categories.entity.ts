import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Products } from "./Products.entity";

@Entity("categories")
export class Categories {
  @PrimaryGeneratedColumn("uuid", { name: "category_id" })
  categoryId!: string;

  @Column({ name: "category_name", nullable: true, unique: true })
  categoryName?: string;

  @Column({ name: "parent_category_id", type: "uuid", nullable: true })
  parentCategoryId?: string;

  @OneToMany(() => Categories, (category) => category.parentCategoryId, {
    cascade: true,
  })
  subCategories?: Categories[];

  @OneToMany(() => Products, (prod) => prod.category, {
    cascade: true,
    onDelete: "CASCADE",
  })
  products?: Products[];

  @CreateDateColumn({ name: "created_at" })
  createdAt?: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt?: Date;
}
