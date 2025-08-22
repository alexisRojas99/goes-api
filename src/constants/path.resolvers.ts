import { addAliases } from 'module-alias';

addAliases({
  '@src': __dirname + '/../',
  '@bootstrap': __dirname + '/../bootstrap',
  '@constants': __dirname + '/../constants',
  '@docs': __dirname + '/../docs',
  '@helpers': __dirname + '/../helpers',
  '@locales': __dirname + '/../locales',
  '@middlewares': __dirname + '/../middlewares',
  '@modules': __dirname + '/../modules',
  '@routes': __dirname + '/../routes',
  '@services': __dirname + '/../services',
  '@test': __dirname + '/../../test',
});
