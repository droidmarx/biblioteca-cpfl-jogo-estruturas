// Serve os episódios de revisão em áudio (MP3 guardado em base64 no repo,
// mesmo padrão das fotos da galeria iLash — o conector do GitHub só aceita texto).
import { audioBase64 as ep1 } from "../dados/ep1-chaves-e-estruturas";
import { audioBase64 as ep2 } from "../dados/ep2-transformador";
import { audioBase64 as ep3 } from "../dados/ep3-tarefas-comerciais";
import { audioBase64 as ep4 } from "../dados/ep4-modelos-de-chaves";
import { audioBase64 as ep5 } from "../dados/ep5-montagem-estruturas";

const EPISODIOS: Record<string, string> = {
  "ep1-chaves-e-estruturas.mp3": ep1,
  "ep2-transformador.mp3": ep2,
  "ep3-tarefas-comerciais.mp3": ep3,
  "ep4-modelos-de-chaves.mp3": ep4,
  "ep5-montagem-estruturas.mp3": ep5,
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ ep: string }> }
) {
  const { ep } = await params;
  const b64 = EPISODIOS[ep];
  if (!b64) return new Response("Episódio não encontrado", { status: 404 });
  const bytes = Buffer.from(b64, "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
