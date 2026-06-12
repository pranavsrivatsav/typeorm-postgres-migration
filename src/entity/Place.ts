import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("place")
export class Place {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  name: string;

  @Column({ type: "point" })
  loc: string;
}
