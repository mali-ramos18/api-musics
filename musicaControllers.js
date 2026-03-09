const musicaModel = require("../models/musicaModels");

function listarTodos(req, res) {
  try {
    const musicas = musicaModel.listarTodos();
    res.status(200).json(musicas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar músicas",
      erro: erro.message,
    });
  }
}

function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido - deve ser um número",
      });
    }
    const musica = musicaModel.buscarPorId(id);
    if (musica) {
      res.status(200).json(musica);
    } else {
      res.status(404).json({
        mensagem: `Música com ID ${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar música",
      erro: erro.message,
    });
  }
}

function buscarPorNome(req, res) {
  try {
    const { nome } = req.params;
    const musicas = musicaModel.buscarPorNome(nome);
    res.status(200).json(musicas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar músicas por nome",
      erro: erro.message,
    });
  }
}

function criar(req, res) {
  try {
    const { nome, autor, album, preco } = req.body;
    if (!nome || !autor || !album || !preco) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios: nome, autor, album, preco",
      });
    }
    if (parseFloat(preco) <= 0) {
      return res.status(400).json({
        mensagem: "O preço deve ser maior que zero",
      });
    }
    const novaMusica = musicaModel.criar({
      nome,
      autor,
      album,
      preco,
    });
    res.status(201).json(novaMusica);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar música",
      erro: erro.message,
    });
  }
}

function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, autor, album, preco } = req.body;
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }
    if (!nome || !autor || !album || !preco) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios para atualização completa",
      });
    }
    if (parseFloat(preco) <= 0) {
      return res.status(400).json({
        mensagem: "O preço deve ser maior que zero",
      });
    }
    const musicaAtualizada = musicaModel.atualizar(id, {
      nome,
      autor,
      album,
      preco,
    });
    if (musicaAtualizada) {
      res.status(200).json(musicaAtualizada);
    } else {
      res.status(404).json({
        mensagem: `Música com ID ${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar música",
      erro: erro.message,
    });
  }
}

function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }
    const deletado = musicaModel.deletar(id);
    if (deletado) {
      res.status(200).json({
        mensagem: `Música com ID ${id} removida com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `Música com ID ${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar música",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodos,
  buscarPorId,
  buscarPorNome,
  criar,
  atualizar,
  deletar,
};
