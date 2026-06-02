import { Injectable } from '@nestjs/common';
import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  UpdateEvent,
} from 'typeorm';
import { CarPostEntity } from '../entities/car-post.entity';
import { CarPostPriceEntity } from '../../../../../car-post-prices/infrastructure/persistence/relational/entities/car-post-price.entity';

@Injectable()
@EventSubscriber()
export class CarPostPriceSubscriber implements EntitySubscriberInterface<CarPostEntity> {
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  listenTo() {
    return CarPostEntity;
  }

  async afterUpdate(event: UpdateEvent<CarPostEntity>): Promise<void> {
    const entity = event.entity as CarPostEntity | undefined;
    const databaseEntity = event.databaseEntity as CarPostEntity | undefined;

    if (!entity || !databaseEntity) return;
    if (Number(entity.price) === Number(databaseEntity.price)) return;

    const priceRecord = new CarPostPriceEntity();
    priceRecord.carPost = entity;
    priceRecord.price = entity.price;
    priceRecord.changedAt = new Date();

    await event.manager.save(CarPostPriceEntity, priceRecord);
  }
}
