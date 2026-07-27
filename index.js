import dns from "node:dns"
dns.setServers(["8.8.8.8","8.8.4.4"])

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import VerificarImg from "./services/Vision.js";
import upload from "./uploads/multer.js";

dotenv.config();

const Porta = process.env.Porta;
const app = express();

app.use(cors());
app.use(express.json());

app.post("/validar/img", (req, res) => {
  upload.single("foto")(req, res, async (err) => {
    if (err && err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        mensagem: "a imagem não pode possuir mais do que 10MB",
      });
    }
    try {
      const foto = req.file?.path;
      if (!foto) {
        return res.status(400).json({
          mensagem: "adicione uma foto pra ser verificada!",
        });
      }
      if (!req.file.mimetype.startsWith("image/")) {
        return res.status(422).json({
          mensagem: "adicione apenas imagem",
        });
      }
      const analise = await VerificarImg(foto);
      const dados = {
        adulto: analise.conteudo_adulto,
        violencia: analise.conteudo_violento,
        medico: analise.conteudo_medico,
        racy: analise.conteudo_racy,
      };
      res.status(200).json({
        mensagem: "imagem analisada com sucesso",
        foto,
        dados,
      });
    } catch (erro) {
      console.log(erro);
      res.status(500).json({
        mensagem:
          "erro ao verificar a imagem.Verifique sua conexão e volte a tentar",
      });
    }
  });
});

app.listen(Porta, () => {
  console.log(`servidor rodando na porta ${Porta}`);
});
