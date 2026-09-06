import {NextResponse} from 'next/server';
export async function POST(){return NextResponse.json({success:false,error:'Online checkout is not available.'},{status:503})}
