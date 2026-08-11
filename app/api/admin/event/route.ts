import { NextRequest, NextResponse } from "next/server";
import { getEventConfig, saveEventConfig } from "@/lib/eventConfig";

export async function GET() {
  return NextResponse.json(getEventConfig());
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  const date = typeof body?.date === "string" ? body.date.trim() : "";
  const location = typeof body?.location === "string" ? body.location.trim() : "";
  const price = Number(body?.price);

  if (!date || !location || !Number.isFinite(price) || price <= 0) {
    return NextResponse.json(
      { error: "Preencha data, local e um preço válido maior que zero." },
      { status: 400 }
    );
  }

  try {
    saveEventConfig({ date, location, price });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Não foi possível salvar. Em ambientes serverless (como a Vercel) o sistema de arquivos é somente leitura em produção — veja o aviso no painel.",
      },
      { status: 500 }
    );
  }
}
