import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("place")
export class Place {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  name: string;

  @Column({ type: "numeric", precision: 10, scale: 7 })
  lat: number;

  @Column({ type: "numeric", precision: 10, scale: 7 })
  lon: number;

  @Column({ type: "point" })
  loc: string;
}
