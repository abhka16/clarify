import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const redirectTo = requestUrl.origin + '/compare'

  if (code) {
    // Create the redirect response first so we can attach cookies to it.
    const response = NextResponse.redirect(redirectTo)

    const supabase = createServerClient(
      'https://ctwymxqsphbaeabkjrtl.supabase.co',
      'sb_publishable_XOkmcDYiaFvYuQudknrbCg_nzE3Sf1v',
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            // Write session cookies directly onto the redirect response so
            // the browser receives them in the same round-trip.
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options)
            })
          },
        },
      }
    )

    await supabase.auth.exchangeCodeForSession(code)
    return response
  }

  return NextResponse.redirect(redirectTo)
}
