# ValidaFarma

App Android para equipes de farmácia controlarem a validade dos produtos e receberem alertas antes que eles vençam.

## O problema

Minha esposa trabalha como Gerente Farmaceutica e esta com um problema para acompanhar a validade dos produtos , ja que ela não te acesso ao programa que tem o controle de todo estoque e portanto vive se passando na validade.

## Como funciona

1. O funcionário lê o código de barras do produto com a câmera.
2. Tira uma foto da data de validade, e o app lê a data automaticamente (OCR).
3. Confirma com um toque e o lote fica salvo para toda a equipe.
4. Todo dia o app avisa por notificação quais produtos estão perto de vencer (90, 60 e 30 dias).

## Tecnologias

- React Native + Expo (TypeScript, Expo Router)
- Supabase (PostgreSQL, autenticação, Row Level Security)
- Google ML Kit (leitura de texto no celular)
- Expo Notifications

## Status do projeto

🚧 Em desenvolvimento

- [x] Documentação de requisitos e arquitetura
- [x] Projeto Expo configurado
- [ ] Login e cadastro da loja
- [ ] Cadastro de produtos com código de barras
- [ ] Leitura da validade por foto
- [ ] Alertas diários e baixa de lotes
- [ ] Piloto em uma farmácia real

## Como rodar localmente

```bash
git clone https://github.com/eng-andersonpereira/validafarma.git
cd validafarma
npm install
npx expo start
```

## Autor

Anderson Pereira, estudante de Engenharia de Software
[LinkedIn]https://www.linkedin.com/in/anderson-pereira-09280257/ · [GitHub](https://github.com/eng-andersonpereira/validafarma)