import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('price_items')
export class PriceItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', default: 0 })
  sortOrder: number;

  @Column({ type: 'varchar', length: 120 })
  category: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  /** Ціна в гривнях; null — «Вартість уточнюйте у адміністратора» */
  @Column({ type: 'int', nullable: true })
  price: number | null;

  /** true — ціна «від …» */
  @Column({ type: 'boolean', default: false })
  priceFrom: boolean;

  @Column({ type: 'varchar', length: 240, nullable: true })
  note: string | null;

  /** Основна сторінка послуги — посилання з /tsiny (перший елемент serviceSlugs) */
  @Column({ type: 'varchar', length: 80, nullable: true })
  serviceSlug: string | null;

  /** Усі сторінки послуг, у блоці «Вартість» яких показується ця позиція */
  @Column({ type: 'jsonb', default: () => "'[]'" })
  serviceSlugs: string[];
}
