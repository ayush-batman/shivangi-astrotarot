import {NextResponse} from 'next/server';
export async function POST(){return NextResponse.json({error:'Online checkout is not available. Please confirm your consultation directly with Shivangi.'},{status:503})}
