/// <reference types="cypress" />


const {homePage} = require('../support/Pages/home.page');
const loginPage = require('../support/Pages/login.page');
const { email , senha } = require('../fixtures/data.json');
const { profilePage } = require('../support/Pages/profile.page');

describe('Teste de Autenticação', () => {

  beforeEach(() => {
    cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br' });
    cy.visit('/');
  })


  it('Deve fazer o login com sucesso', () => {
    homePage.openMenu('Account')
    loginPage.login(email, senha)
    homePage.openMenu('Account')
    profilePage.customerName().should('have.text', 'EBAC Cliente')
  })
})