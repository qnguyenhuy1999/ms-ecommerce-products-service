import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { SKUs } from "./SKUs.entity";

@Entity({ name: "sku_images" })
export class SKUImages {
  @PrimaryGeneratedColumn() image_id!: number;

  @Column("text") 
  image_url!: string;

  @Column("boolean", { default: false }) 
  is_primary!: boolean;

  @ManyToOne(() => SKUs, sku => sku.images, { nullable: false })
  sku!: SKUs;

  @CreateDateColumn({ name: "created_at", default: new Date() })
  createdAt?: Date;

  @UpdateDateColumn({ name: "updated_at", default: new Date() })
  updatedAt?: Date;
}
