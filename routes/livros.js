const express = require('express');
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const livros = await obterLivros();
    res.json(livros);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao obter livros' });
  }
});

router.post('/', async (req, res) => {
  try {
    await incluir(req.body);
    res.json({ message: 'Livro incluído com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao incluir livro' });
  }
});

router.delete('/:codigo', async (req, res) => {
  try {
    await excluir(req.params.codigo);
    res.json({ message: 'Livro excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir livro' });
  }
});

module.exports = router;
