import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BucketListItemModel from '@/models/BucketListItem';

// POST - Swap two items' IDs
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { id1, id2 } = await request.json();
    
    if (!id1 || !id2) {
      return NextResponse.json(
        { success: false, error: 'Both IDs required' },
        { status: 400 }
      );
    }
    
    // Find both items
    const item1 = await BucketListItemModel.findOne({ id: id1 });
    const item2 = await BucketListItemModel.findOne({ id: id2 });
    
    if (!item1 || !item2) {
      return NextResponse.json(
        { success: false, error: 'One or both items not found' },
        { status: 404 }
      );
    }
    
    // Swap IDs using a temporary value to avoid unique constraint issues
    await BucketListItemModel.updateOne({ id: id1 }, { $set: { id: -1 } });
    await BucketListItemModel.updateOne({ id: id2 }, { $set: { id: id1 } });
    await BucketListItemModel.updateOne({ id: -1 }, { $set: { id: id2 } });
    
    return NextResponse.json({ success: true, message: 'Items swapped' });
  } catch (error) {
    console.error('Error swapping items:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to swap items' },
      { status: 500 }
    );
  }
}

