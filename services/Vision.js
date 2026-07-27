import vision from "@google-cloud/vision";
import dotenv from "dotenv";

dotenv.config();

const cliente = new vision.ImageAnnotatorClient({
  credentials: JSON.parse(process.env.Google_Credential),
});

async function VerificarImg(caminho) {
    
  const [resultado] = await cliente.safeSearchDetection(caminho);
  const safe = resultado.safeSearchAnnotation;

  function traduzir(valor) {
    traducoes = {
      UNKNOWN: "DESCONHECIDO",
      VERY_UNLIKELY: "MUITO IMPROVAVEL",
      UNLIKELY: "IMPROVAVEL",
      POSSIBLE: "POSSIVEL",
      LIKELY: "PROVAVEL",
      VERY_LIKELY: "MUITO PROVAVEL",
    };
    return traducoes[valor] || valor;
  }

  return {
    conteudo_adulto: traduzir(safe.adult),
    conteudo_violento: traduzir(safe.violence),
    conteudo_medico: traduzir(safe.medical),
    conteudo_racy: traduzir(safe.racy),
  };
}

export default VerificarImg;
