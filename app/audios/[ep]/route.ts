// Serve os episódios de revisão em áudio. O MP3 fica guardado em base64
// (.b64.txt) no repo — o conector do GitHub só aceita texto — e é lido do
// disco em runtime para o build não precisar processar os arquivos grandes.
import { readFile } from "fs/promises";
import path from "path";

const EPISODIOS = new Set([
  "ep1-chaves-e-estruturas",
  "ep2-transformador",
  "ep3-tarefas-comerciais",
  "ep4-modelos-de-chaves",
  "ep5-montagem-estruturas",
]);

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ ep: string }> }
) {
  const { ep } = await params;
  const nome = ep.replace(/\.mp3$/, "");
  if (!EPISODIOS.has(nome)) {
    return new Response("Episódio não encontrado", { status: 404 });
  }
  const b64 = await readFile(
    path.join(process.cwd(), "app/audios/dados", `${nome}.b64.txt`),
    "utf8"
  );
  const bytes = Buffer.from(b64.trim(), "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
