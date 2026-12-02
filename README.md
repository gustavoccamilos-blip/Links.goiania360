# Goiânia 360 — página de links

Página responsiva de links com formulário em modal e endpoint serverless para enviar os contatos por e-mail.

## Arquivos
- `index.html`: página, estilos, animações e formulário.
- `logo-goiania360.webp`: logo fornecida, ampliada para alta resolução.
- `api/contact.js`: backend serverless (Vercel) que valida os campos e envia o lead pela API do Resend.

## Ativar o recebimento dos formulários
1. Publique esta pasta em um projeto da Vercel.
2. Crie uma conta no Resend e verifique um domínio/remetente que você controla.
3. Em Vercel → Settings → Environment Variables, configure:
   - `RESEND_API_KEY`: chave privada da API do Resend.
   - `LEAD_EMAIL`: endereço que receberá os contatos.
   - `FROM_EMAIL`: remetente autorizado/verificado no Resend, por exemplo `Goiânia 360 <contato@seudominio.com.br>`.
4. Faça um novo deploy.

O formulário envia nome, telefone, e-mail e empreendimento opcional para `/api/contact`. O backend valida os dados, inclui um campo honeypot anti-spam e encaminha o lead para `LEAD_EMAIL`. Nenhuma chave secreta deve ser colocada no HTML.

## Observações
- O endpoint já está implementado, mas não enviará e-mails até que as três variáveis acima estejam configuradas e o projeto seja publicado na Vercel.
- Os links “Portal de oportunidades” e “Mercado imobiliário em foco” usam o endereço informado: `https://www.goiania360.com.br/imoveis`.
