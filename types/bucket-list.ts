export enum BucketListItemStatus {
  TODO = 'TODO',
  PLANNED = 'PLANNED',
  INPROGRESS = 'INPROGRESS',
  COMPLETED = 'COMPLETED',
}

export interface BucketListItem {
  _id?: string;
  id: number;
  title: string;
  status: BucketListItemStatus;
  description?: string;
  tiktok_link?: string;
  instagram_link?: string;
  youtube_link?: string;
  completed_date?: Date;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

