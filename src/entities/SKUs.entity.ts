import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Products } from "./Products.entity";
import {  SKUImages } from "./SKUImages.entity";
import { Deals } from "./Deals.entity";

@Entity({ name: "skus" })
export class SKUs {
  @PrimaryGeneratedColumn() sku_id!: number;

  @Column({ unique: true }) 
  sku_code!: string;

  @Column({ unique: true }) 
  variant_name!: string;

  @Column("decimal", { precision: 10, scale: 2 }) 
  price!: number;

  // TODO: Implement inventory management
  @Column("int", { default: 0 }) 
  inventory_qty!: number;

  @ManyToOne(() => Products, prod => prod.skus, { nullable: false })
  product!: Products;

  @OneToMany(() => SKUImages, img => img.sku, { cascade: true })
  images!: SKUImages[];

  @OneToMany(() => Deals, deal => deal.sku, { cascade: true })
  deals!: Deals[];

  @CreateDateColumn({ name: "created_at", default: new Date() })
  createdAt?: Date;

  @UpdateDateColumn({ name: "updated_at", default: new Date() })
  updatedAt?: Date;
}
