import '@testing-library/cypress/add-commands';
import { drainArticles } from './cleanup';

afterEach(() => {
  drainArticles();
});
