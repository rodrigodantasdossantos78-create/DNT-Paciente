# DNT Paciente (HTML)

Versão standalone do aplicativo do paciente de odontologia DNT: HTML/CSS/JS puro, sem build e sem dependências externas. Os dados ficam no `localStorage` do aparelho (protótipo local, ainda sem conexão com o DNT Gestão).

## Arquivos

- `index.html` — o aplicativo inteiro (logo e nuvemzinha embutidas)
- `manifest.webmanifest` + `icon-192.png` / `icon-512.png` — instalação como app na tela inicial (PWA)

## Publicar

- **GitHub:** crie um repositório novo e envie estes arquivos.
- **Vercel:** importe o repositório; não precisa de comando de build nem pasta de saída (site estático na raiz).
- **iPhone:** abrir o endereço no Safari → Compartilhar → Adicionar à Tela de Início.
- **Android:** abrir o endereço no Chrome → menu → Instalar aplicativo / Adicionar à tela inicial. O APK existente também pode apontar para esse endereço.

## Avisos

- Conta, senha (hash no cliente) e dados são locais ao aparelho/navegador — não sincronizam entre aparelhos.
- Avisos da clínica, consultas, documentos e financeiro aparecem no **Modo demonstração**, rotulados como exemplo, até a conexão real com o DNT Gestão.
