# Weather API

Uma API em TypeScript para consultar o clima de uma cidade utilizando a API do OpenWeather, com suporte a cache em Redis para reduzir chamadas repetidas.

## Visão Geral

Esta aplicação expõe uma API HTTP simples para retornar dados meteorológicos de uma cidade. O fluxo principal é:

1. Receber uma requisição para um endpoint de clima.
2. Verificar se os dados já estão armazenados em cache no Redis.
3. Se não houver cache, consultar a API do OpenWeather.
4. Normalizar a resposta e retornar um payload simplificado.

O projeto foi implementado em Node.js com Express e TypeScript.

---

## Funcionalidades

As funcionalidades confirmadas pelo código são:

- Consulta do clima para uma cidade específica.
- Integração com a API do OpenWeather.
- Armazenamento em cache de respostas no Redis.
- Resposta simplificada com cidade, temperatura, descrição, umidade e velocidade do vento.
- Tratamento de erro para cidades não encontradas.
- Middleware global de tratamento de erros.

---

## Arquitetura

A aplicação segue uma organização em camadas simples:

- O ponto de entrada é o arquivo principal, que inicia o servidor Express e conecta ao Redis.
- O módulo de aplicação registra os middlewares e as rotas.
- O controlador expõe a rota HTTP.
- O serviço coordena a lógica de busca em cache e consulta ao provedor externo.
- O provedor externo faz a chamada à API do OpenWeather.
- O repositório de cache encapsula a interação com o Redis.
- Os erros específicos são tratados por um handler central.

Fluxo de execução:

```text
Cliente -> Controller -> Service -> Cache/Provider -> Response
```

---

## Tecnologias Utilizadas

As tecnologias e bibliotecas identificadas no projeto são:

- Node.js
- TypeScript
- Express
- Redis
- Axios
- Dotenv
- ts-node
- Nodemon
- TypeScript Compiler (tsc)
- Jest (presente como dependência de desenvolvimento, mas sem suíte de testes implementada)

---

## Estrutura de Pastas

```text
src/
├── App.ts
├── index.ts
├── exceptions/
│   ├── CityNotFoundException.ts
│   └── handler/
│       └── ErrorHandler.ts
├── providers/
│   └── openweather.provider.ts
├── repository/
│   └── infra/
│       ├── redis.cache.ts
│       └── redis.client.ts
├── weather/
│   ├── controller/
│   │   └── weather.controller.ts
│   ├── dto/
│   │   └── response/
│   │       └── weather.response.ts
│   └── service/
│       └── weather.service.ts
```

Principais diretórios:

- src/: código-fonte da aplicação.
- src/weather/: camada de domínio relacionada ao clima.
- src/providers/: integração externa com a API do OpenWeather.
- src/repository/: abstração da camada de cache/Redis.
- src/exceptions/: classes e handlers de erro.

---

## Instalação

Pré-requisitos:

- Node.js com npm
- Redis acessível em uma URL válida
- Chave de API do OpenWeather

Passos:

```bash
git clone <url-do-repositorio>
cd weatherAPI
npm install
```

---

## Configuração

O projeto utiliza variáveis de ambiente para configuração.

Arquivo de exemplo:

```env
OPENWEATHER_API_KEY="your_api_key_here"
REDIS_URL="redis://redis.url.here"
```

Variáveis esperadas:

- OPENWEATHER_API_KEY: chave usada para consultar a API do OpenWeather.
- REDIS_URL: URL do servidor Redis.

O arquivo .env já está presente no repositório com valores locais de exemplo.

---

## Como Executar

A aplicação inicia na porta 3000.

Em modo de desenvolvimento:

```bash
npm run dev
```

Ou diretamente:

```bash
npm start
```

A API ficará disponível em:

```text
http://localhost:3000
```

---

## Desenvolvimento

Para trabalhar no projeto em modo de desenvolvimento, o comando abaixo é utilizado:

```bash
npm run dev
```

Esse comando executa o servidor com Nodemon, observando alterações no ponto de entrada principal.

---

## Testes

Ainda não existe uma suíte de testes implementada neste repositório. O script de teste definido em package.json ainda é um placeholder e retorna uma mensagem de erro.

```bash
npm test
```

---

## Build

Para gerar a versão compilada da aplicação:

```bash
npm run build
```

A saída é gerada na pasta dist com base no tsconfig.json.

---

## Scripts

```json
{
  "test": "echo \"Error: no test specified\" && exit 1",
  "dev": "nodemon --watch src/index.ts --exec ts-node src/index.ts",
  "build": "tsc",
  "start": "ts-node src/index.ts"
}
```

---

## API

A aplicação expõe o seguinte endpoint:

### GET /api/weather/:city

Retorna o clima atual de uma cidade.

Exemplo:

```bash
curl http://localhost:3000/api/weather/lisbon
```

Resposta esperada:

```json
{
  "city": "Lisbon",
  "temperature": 24,
  "description": "clear sky",
  "humidity": 60,
  "windSpeed": 3.5
}
```

Comportamento de erro:

- Se a cidade não for encontrada, a API retorna status 404 com uma mensagem informando que a cidade não foi localizada.
- Erros internos retornam status 500.

---

## Melhorias Futuras

Limitações observáveis no projeto:

- Não há testes automatizados implementados.
- O script npm test é apenas um placeholder.
- A configuração depende de variáveis de ambiente e de um servidor Redis em execução.
- Não foram identificados arquivos de Docker, CI/CD ou workflow no repositório.
- O projeto não define uma versão explícita do Node.js ou do npm no arquivo de configuração.

---

## Contribuição

Contribuições podem ser feitas por meio de pull requests ou alterações no repositório. Como o projeto ainda não possui uma suíte de testes ou fluxo CI/CD definido, é recomendável validar manualmente o comportamento da API após alterações.

Passos sugeridos:

1. Criar uma branch para a alteração.
2. Ajustar ou adicionar código conforme necessário.
3. Verificar a execução local com os comandos de desenvolvimento ou build.
4. Enviar a mudança para revisão.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
