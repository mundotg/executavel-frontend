self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/(\\/?index|\\/?index\\.json))?[\\/#\\?]?$",
    "originalSource": "/"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/dashboard(\\.json)?[\\/#\\?]?$",
    "originalSource": "/dashboard"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/auth\\/login(\\.json)?[\\/#\\?]?$",
    "originalSource": "/auth/login"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/auth\\/register(\\.json)?[\\/#\\?]?$",
    "originalSource": "/auth/register"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/conexao(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/conexao"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/consultas(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/consultas"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/configuracao(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/configuracao"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/tabelas(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/tabelas"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/ocr(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/ocr"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/chatGPT(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/chatGPT"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/geradorCodigo(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/geradorCodigo"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/geradorImagens(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/geradorImagens"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/sobre(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/sobre"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/test(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/test"
  },
  {
    "regexp": "^(?:\\/(_next\\/data\\/[^/]{1,}))?\\/home\\/tester(\\.json)?[\\/#\\?]?$",
    "originalSource": "/home/tester"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()