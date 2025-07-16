import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { SKUs } from "./SKUs.entity";

@Entity({ name: "deals" })
export class Deals {
  @PrimaryGeneratedColumn() deal_id!: number;

  @ManyToOne(() => SKUs, sku => sku.deals, { nullable: false })
  sku!: SKUs;

  @Column("decimal", { precision: 10, scale: 2 }) 
  deal_price!: number;
  
  @Column("text", { nullable: true }) 
  description?: string;

  @CreateDateColumn({ name: "created_at", default: new Date() })
  createdAt?: Date;

  @UpdateDateColumn({ name: "updated_at", default: new Date() })
  updatedAt?: Date;
}
