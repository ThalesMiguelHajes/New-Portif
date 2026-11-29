# Thales Hajes · Portfólio

Portfólio profissional de **gestão de projetos, tecnologia e educação**, em português e inglês.
Site estático (HTML + CSS + JavaScript puro), sem build e sem dependências. Publicado pelo GitHub Pages
a partir da branch `main`, pasta raiz: <https://thalesmiguelhajes.github.io/New-Portif/>

## Seções

1. **No palco**: três palestras TED-Ed (vídeo abre no próprio site) e a palestra no IFSP.
2. **Estudos de caso** (seis): Harpo, ScorpionBits, GameLab · SESC, AgroBits, Hackathon SEMCOMP × iFood e HUB.
3. **Trajetória**: Concilig, AlphaMec, Harpo, GameLab, hackathon e ScorpionBits, em ordem cronológica.
4. **Ensino**: oficinas, cursos e palestras, com o curso da DIO marcado como atividade futura contratada.
5. **Formação e competências**: ADS no IFSP Araraquara (em andamento) e competências por grupo.
6. **Conquistas e reconhecimento**: o que já aconteceu e os próximos passos, separados.
7. **Bastidores**, 8. **Como eu trabalho**, 9. **Currículos**, 10. **Contato**.

## Idiomas (PT-BR / EN)

- O português está no conteúdo de cada elemento do `index.html`; o inglês fica **ao lado**, no atributo `data-en`.
- Para atributos: `data-en-alt`, `data-en-aria-label`, `data-en-caption` (legenda das fotos), `data-en-content` (metadados) e `data-en-href`.
- **Ao mudar um texto, mude as duas versões.**
- O seletor PT | EN fica no cabeçalho; a escolha fica salva no navegador.
- Link direto para a versão em inglês: `https://thalesmiguelhajes.github.io/New-Portif/?lang=en`.

## Currículos

Os botões aparecem como "Em breve" até o PDF existir. Instruções em [`assets/cv/LEIA-ME.md`](assets/cv/LEIA-ME.md):
salvar o PDF com o nome indicado e trocar `data-pronto="nao"` por `data-pronto="sim"` no botão.

## Onde mexer

- **Cores e fontes**: variáveis no topo de `assets/style.css` (`--accent` é o laranja).
- **Fotos**: `assets/img/` em WebP. Para trocar uma foto, salve com o mesmo nome.
- **Palestras**: cada vídeo usa o ID do YouTube no atributo `data-yt`.
- **Dados estruturados (SEO)**: bloco `application/ld+json` no `<head>` do `index.html`.
- **Depois de editar CSS ou JS**: aumente o `?v=` no `index.html` para os navegadores baixarem a versão nova.
