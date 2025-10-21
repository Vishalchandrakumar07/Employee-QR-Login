import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token)
    return NextResponse.json({ error: "Missing token" }, { status: 400 });

  const { data: employee, error } = await supabase
    .from("employees")
    .select("*")
    .eq("qr_token", token)
    .single();

  if (error || !employee)
    return NextResponse.json({ error: "Invalid QR Code" }, { status: 404 });

  const now = new Date();

  await supabase
    .from("employees")
    .update({ last_login: now, status: "checked_in" })
    .eq("id", employee.id);

  // Send data to Make.com
  await fetch(process.env.MAKE_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      employee_id: employee.id,
      name: employee.name,
      email: employee.email,
      time: now,
      action: "login",
    }),
  });

  return NextResponse.json({
    message: "Login success",
    name: employee.name,
    time: now,
  });
}
