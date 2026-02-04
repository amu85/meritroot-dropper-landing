import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';

export async function POST(request: Request) {
    try {
        await dbConnect();

        const formData = await request.formData();
        const name = formData.get('name');
        const phone = formData.get('phone');
        const exam = formData.get('exam');

        // Create new enquiry in database
        const enquiry = await Enquiry.create({
            name,
            phone,
            exam,
        });

        console.log('Enquiry Saved:', enquiry);

        // Redirect back to a success page or the home page with a success message
        return NextResponse.redirect(new URL('/?success=true', request.url), { status: 303 });
    } catch (error) {
        console.error('Error saving enquiry:', error);
        return NextResponse.json({ error: 'Failed to process enquiry' }, { status: 500 });
    }
}
