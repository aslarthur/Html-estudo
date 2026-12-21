# Antunes Barbershop

Site público e painel administrativo conectados ao projeto Supabase `antunes-barbershop`.

## Arquivos principais
- `index.html`, `style.css`, `app.js`: site público e formulário de agendamento.
- `auth.html`, `auth.css`, `auth.js`: login e cadastro.
- `dashboard.html`, `dashboard.css`, `dashboard.js`: painel protegido, agenda e gestão de equipe.
- `supabase-config.js`: URL e chave publicável do Supabase (não contém chave secreta).

## Como funciona o cadastro
1. O proprietário deve criar a primeira conta em `auth.html`.
2. O banco cria a empresa e marca essa primeira conta como proprietária.
3. Cadastros seguintes entram como profissionais pendentes; não acessam o painel até aprovação.
4. O proprietário aprova, recusa ou revoga profissionais na seção “Equipe e permissões”.
5. Somente o proprietário pode enviar convites e gerenciar permissões.

**Importante:** faça o cadastro do proprietário primeiro, antes de divulgar o endereço do site. O primeiro cadastro é automaticamente o proprietário.

## Publicação e autenticação
- Publique os arquivos mantendo a estrutura de pastas.
- No Supabase Auth, configure a URL pública do site em Site URL e Redirect URLs.
- Confirme que a confirmação de e-mail está habilitada e teste cadastro/login.
- A função `invite-team-member` foi implantada. O envio real de convites depende da configuração de e-mail/SMTP do projeto Supabase; sem isso, a interface pode mostrar erro de envio.
- Nunca coloque uma `service_role` ou secret key em arquivos do navegador. A função usa essa chave apenas no servidor.

## Observações
- Os agendamentos agora são gravados no banco online e aparecem no painel dos usuários autorizados.
- O banco impede dois pedidos ativos no mesmo horário exato. A checagem de sobreposição entre serviços com durações diferentes ainda precisa de uma validação adicional antes de usar como agenda comercial definitiva.
- As imagens da galeria são referências visuais, não fotos confirmadas de trabalhos da barbearia. Fotos reais dos profissionais precisam ser fornecidas pelo estabelecimento.
