import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BucketListItemModel from '@/models/BucketListItem';

// GET all bucket list items
export async function GET() {
  try {
    await connectDB();
    const items = await BucketListItemModel.find({}).sort({ id: 1 });
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error('Error fetching bucket list items:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

// POST - Create a new bucket list item
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const item = await BucketListItemModel.create(body);
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch (error) {
    console.error('Error creating bucket list item:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create item' },
      { status: 500 }
    );
  }
}

