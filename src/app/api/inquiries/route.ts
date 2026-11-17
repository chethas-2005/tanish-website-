import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { getServiceRoleClient } from '@/lib/supabase';
import { checkRateLimit } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';

const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

const inquirySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  organisation: z.string().max(150).optional(),
  phone: z.string().min(5, 'Valid phone number is required').max(30),
  service_needed: z.string().max(150).optional(),
  message: z.string().min(5, 'Message is too short').max(2000),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    
    // 1. Rate limiting (max 3 submissions per IP per 10 minutes)
    const isAllowed = await checkRateLimit(ip, 3, 600);
    if (!isAllowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // 2. Parse and validate body
    const body = await req.json();
    const validatedData = inquirySchema.parse(body);

    // 3. Basic spam check (e.g. check for links in name or overly spammy keywords)
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    if (urlPattern.test(validatedData.name)) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    // 4. Save to Supabase using Service Role (Bypasses RLS for insertions)
    const supabaseAdmin = getServiceRoleClient();
    const { data, error: dbError } = await supabaseAdmin
      .from('inquiries')
      .insert([
        {
          name: validatedData.name,
          organisation: validatedData.organisation,
          phone: validatedData.phone,
          service_needed: validatedData.service_needed,
          message: validatedData.message,
          ip_address: ip,
        },
      ])
      .select('id')
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
    }

    // 5. Send email notification via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          from: 'Acme <onboarding@resend.dev>', // Use default testing domain or yours
          to: 'tanishuniform@gmail.com',
          subject: `New Inquiry from ${validatedData.name}`,
          html: `
            <h2>New Inquiry Submitted</h2>
            <p><strong>Name:</strong> ${validatedData.name}</p>
            <p><strong>Organisation:</strong> ${validatedData.organisation || 'N/A'}</p>
            <p><strong>Phone:</strong> ${validatedData.phone}</p>
            <p><strong>Service Needed:</strong> ${validatedData.service_needed || 'N/A'}</p>
            <p><strong>Message:</strong></p>
            <blockquote style="border-left: 4px solid #ccc; padding-left: 10px;">
              ${validatedData.message.replace(/\n/g, '<br/>')}
            </blockquote>
          `,
        });
      } catch (emailError) {
        console.error('Failed to send email:', emailError);
        // We still return success to the user since the DB save worked
      }
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
