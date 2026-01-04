import mongoose, { Schema, Model } from 'mongoose';
import { BucketListItem, BucketListItemStatus } from '@/types/bucket-list';

const BucketListItemSchema = new Schema<BucketListItem>(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(BucketListItemStatus),
      default: BucketListItemStatus.TODO,
    },
    description: {
      type: String,
      default: '',
    },
    tiktok_link: {
      type: String,
      default: '',
    },
    instagram_link: {
      type: String,
      default: '',
    },
    youtube_link: {
      type: String,
      default: '',
    },
    completed_date: {
      type: Date,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const BucketListItemModel: Model<BucketListItem> =
  mongoose.models.BucketListItem ||
  mongoose.model<BucketListItem>('BucketListItem', BucketListItemSchema);

export default BucketListItemModel;

